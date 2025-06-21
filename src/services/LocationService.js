import Geolocation from 'react-native-geolocation-service';
import { request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { Platform, Alert, Linking } from 'react-native';

// Configuração da API do Google Maps
const GOOGLE_MAPS_API_KEY = 'AIzaSyCfm8vcaUSpJHKQ2PLt4vUfTiz-ZlBXWnA'; // Substituir pela sua chave real

class LocationService {
  constructor() {
    this.watchId = null;
    this.currentLocation = null;
    this.geocodeCache = new Map(); // Cache para geocodificação
  }

  // Abrir configurações do dispositivo
  openSettings() {
    Linking.openSettings();
  }

  // Solicitar permissões de localização
  async requestLocationPermission() {
    try {
      let permission;
      
      if (Platform.OS === 'ios') {
        permission = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      } else {
        permission = await request(PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION);
      }

      if (permission === RESULTS.GRANTED) {
        return true;
      } else {
        Alert.alert(
          'Permissão de Localização',
          'Para encontrar Friends próximos, precisamos acessar sua localização.',
          [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Configurações', onPress: () => this.openSettings() }
          ]
        );
        return false;
      }
    } catch (error) {
      console.error('Erro ao solicitar permissão de localização:', error);
      return false;
    }
  }

  // Obter localização atual
  async getCurrentLocation() {
    return new Promise((resolve, reject) => {
      const hasPermission = this.requestLocationPermission();
      
      if (!hasPermission) {
        reject(new Error('Permissão de localização negada'));
        return;
      }

      Geolocation.getCurrentPosition(
        (position) => {
          const location = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: position.timestamp
          };
          
          this.currentLocation = location;
          resolve(location);
        },
        (error) => {
          console.error('Erro ao obter localização:', error);
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
        }
      );
    });
  }

  // Monitorar mudanças de localização
  startLocationTracking(callback) {
    this.watchId = Geolocation.watchPosition(
      (position) => {
        const location = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp
        };
        
        this.currentLocation = location;
        callback(location);
      },
      (error) => {
        console.error('Erro no tracking de localização:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 100, // Atualizar a cada 100 metros
        interval: 30000, // Atualizar a cada 30 segundos
      }
    );
  }

  // Parar monitoramento de localização
  stopLocationTracking() {
    if (this.watchId !== null) {
      Geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
  }

  // Calcular distância entre duas coordenadas (fórmula Haversine)
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Raio da Terra em km
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);
    
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance; // Retorna distância em km
  }

  toRad(value) {
    return value * Math.PI / 180;
  }

  // Filtrar friends por proximidade
  filterFriendsByProximity(friends, userLocation, radiusKm = 50) {
    if (!userLocation || !friends) return friends;

    return friends.filter(friend => {
      if (!friend.location || !friend.location.coordinates) return false;
      
      const distance = this.calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        friend.location.coordinates.latitude,
        friend.location.coordinates.longitude
      );
      
      return distance <= radiusKm;
    }).map(friend => ({
      ...friend,
      distance: this.calculateDistance(
        userLocation.latitude,
        userLocation.longitude,
        friend.location.coordinates.latitude,
        friend.location.coordinates.longitude
      )
    })).sort((a, b) => a.distance - b.distance);
  }

  // Geocodificação reversa (coordenadas para endereço) - Google Maps API
  async reverseGeocode(latitude, longitude) {
    try {
      const cacheKey = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;
      
      // Verificar cache primeiro
      if (this.geocodeCache.has(cacheKey)) {
        return this.geocodeCache.get(cacheKey);
      }

      if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY') {
        console.warn('Google Maps API Key não configurada, usando dados mock');
        return this.getMockGeocode();
      }

      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}&language=pt-BR`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK' && data.results.length > 0) {
        const result = data.results[0];
        const addressComponents = result.address_components;
        
        const location = {
          city: this.extractAddressComponent(addressComponents, 'locality') || 
                this.extractAddressComponent(addressComponents, 'administrative_area_level_2'),
          state: this.extractAddressComponent(addressComponents, 'administrative_area_level_1'),
          neighborhood: this.extractAddressComponent(addressComponents, 'sublocality') ||
                       this.extractAddressComponent(addressComponents, 'neighborhood'),
          country: this.extractAddressComponent(addressComponents, 'country'),
          postalCode: this.extractAddressComponent(addressComponents, 'postal_code'),
          fullAddress: result.formatted_address,
          coordinates: { latitude, longitude }
        };

        // Armazenar no cache
        this.geocodeCache.set(cacheKey, location);
        
        return location;
      } else {
        console.error('Erro na geocodificação:', data.status, data.error_message);
        return this.getMockGeocode();
      }
    } catch (error) {
      console.error('Erro na geocodificação reversa:', error);
      return this.getMockGeocode();
    }
  }

  // Extrair componente específico do endereço
  extractAddressComponent(components, type) {
    const component = components.find(comp => comp.types.includes(type));
    return component ? component.long_name : null;
  }

  // Geocodificação direta (endereço para coordenadas) - Google Maps API
  async geocode(address) {
    try {
      if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY') {
        console.warn('Google Maps API Key não configurada, usando coordenadas mock');
        return {
          latitude: -23.550520,
          longitude: -46.633308,
          city: 'São Paulo',
          state: 'SP'
        };
      }

      const encodedAddress = encodeURIComponent(address);
      const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodedAddress}&key=${GOOGLE_MAPS_API_KEY}&language=pt-BR`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK' && data.results.length > 0) {
        const result = data.results[0];
        const location = result.geometry.location;
        const addressComponents = result.address_components;
        
        return {
          latitude: location.lat,
          longitude: location.lng,
          city: this.extractAddressComponent(addressComponents, 'locality') || 
                this.extractAddressComponent(addressComponents, 'administrative_area_level_2'),
          state: this.extractAddressComponent(addressComponents, 'administrative_area_level_1'),
          neighborhood: this.extractAddressComponent(addressComponents, 'sublocality'),
          country: this.extractAddressComponent(addressComponents, 'country'),
          fullAddress: result.formatted_address
        };
      } else {
        throw new Error(`Geocoding failed: ${data.status}`);
      }
    } catch (error) {
      console.error('Erro na geocodificação:', error);
      throw error;
    }
  }

  // Busca de locais com autocompletar - Google Places API
  async searchPlaces(query) {
    try {
      if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY') {
        console.warn('Google Maps API Key não configurada, usando sugestões mock');
        return this.getMockPlaceSuggestions(query);
      }

      const encodedQuery = encodeURIComponent(query);
      const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodedQuery}&key=${GOOGLE_MAPS_API_KEY}&language=pt-BR&components=country:br`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK') {
        return data.predictions.map(prediction => ({
          placeId: prediction.place_id,
          description: prediction.description,
          mainText: prediction.structured_formatting.main_text,
          secondaryText: prediction.structured_formatting.secondary_text
        }));
      } else {
        console.error('Erro na busca de locais:', data.status);
        return this.getMockPlaceSuggestions(query);
      }
    } catch (error) {
      console.error('Erro na busca de locais:', error);
      return this.getMockPlaceSuggestions(query);
    }
  }

  // Obter detalhes de um local específico
  async getPlaceDetails(placeId) {
    try {
      if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY') {
        console.warn('Google Maps API Key não configurada');
        return null;
      }

      const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${GOOGLE_MAPS_API_KEY}&language=pt-BR`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK') {
        const place = data.result;
        const location = place.geometry.location;
        
        return {
          placeId: place.place_id,
          name: place.name,
          address: place.formatted_address,
          latitude: location.lat,
          longitude: location.lng,
          types: place.types,
          rating: place.rating,
          photos: place.photos
        };
      } else {
        throw new Error(`Place details failed: ${data.status}`);
      }
    } catch (error) {
      console.error('Erro ao obter detalhes do local:', error);
      throw error;
    }
  }

  // Dados mock para desenvolvimento
  getMockGeocode() {
    return {
      city: 'São Paulo',
      state: 'SP',
      neighborhood: 'Vila Madalena',
      country: 'Brasil',
      postalCode: '05427-000',
      fullAddress: 'Vila Madalena, São Paulo - SP, Brasil',
      coordinates: { latitude: -23.550520, longitude: -46.633308 }
    };
  }

  getMockPlaceSuggestions(query) {
    const suggestions = [
      'São Paulo, SP',
      'Rio de Janeiro, RJ',
      'Belo Horizonte, MG',
      'Salvador, BA',
      'Brasília, DF'
    ];
    
    return suggestions
      .filter(suggestion => suggestion.toLowerCase().includes(query.toLowerCase()))
      .map((suggestion, index) => ({
        placeId: `mock_${index}`,
        description: suggestion,
        mainText: suggestion.split(',')[0],
        secondaryText: suggestion.split(',')[1] || ''
      }));
  }

  // Limpar cache de geocodificação
  clearGeocodeCache() {
    this.geocodeCache.clear();
  }
}

export default new LocationService();
