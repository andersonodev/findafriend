import { Platform } from 'react-native';

// Configuração da API do Google Maps
const GOOGLE_MAPS_API_KEY = 'AIzaSyCfm8vcaUSpJHKQ2PLt4vUfTiz-ZlBXWnA';
const GOOGLE_PLACES_API_KEY = 'AIzaSyCfm8vcaUSpJHKQ2PLt4vUfTiz-ZlBXWnA';

class GoogleMapsService {
  constructor() {
    this.apiKey = GOOGLE_MAPS_API_KEY;
    this.placesApiKey = GOOGLE_PLACES_API_KEY || GOOGLE_MAPS_API_KEY;
    this.geocodeCache = new Map();
    this.placesCache = new Map();
  }

  // Verificar se a API key está configurada
  isConfigured() {
    return this.apiKey && this.apiKey !== 'YOUR_GOOGLE_MAPS_API_KEY';
  }

  // ========== GEOCODIFICAÇÃO ==========

  async geocode(address) {
    try {
      if (!this.isConfigured()) {
        console.warn('Google Maps API Key não configurada');
        return this.getMockCoordinates(address);
      }

      const cacheKey = `geocode_${address}`;
      if (this.geocodeCache.has(cacheKey)) {
        return this.geocodeCache.get(cacheKey);
      }

      const encodedAddress = encodeURIComponent(address);
      const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodedAddress}&key=${this.apiKey}&language=pt-BR&region=br`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK' && data.results.length > 0) {
        const result = data.results[0];
        const location = result.geometry.location;
        const addressComponents = result.address_components;
        
        const geocodeResult = {
          latitude: location.lat,
          longitude: location.lng,
          formattedAddress: result.formatted_address,
          city: this.extractAddressComponent(addressComponents, 'locality') || 
                this.extractAddressComponent(addressComponents, 'administrative_area_level_2'),
          state: this.extractAddressComponent(addressComponents, 'administrative_area_level_1'),
          neighborhood: this.extractAddressComponent(addressComponents, 'sublocality'),
          country: this.extractAddressComponent(addressComponents, 'country'),
          postalCode: this.extractAddressComponent(addressComponents, 'postal_code'),
          viewport: result.geometry.viewport,
          placeId: result.place_id
        };

        this.geocodeCache.set(cacheKey, geocodeResult);
        return geocodeResult;
      } else {
        throw new Error(`Geocoding failed: ${data.status}`);
      }
    } catch (error) {
      console.error('Erro na geocodificação:', error);
      return this.getMockCoordinates(address);
    }
  }

  async reverseGeocode(latitude, longitude) {
    try {
      if (!this.isConfigured()) {
        console.warn('Google Maps API Key não configurada');
        return this.getMockAddress(latitude, longitude);
      }

      const cacheKey = `reverse_${latitude.toFixed(4)}_${longitude.toFixed(4)}`;
      if (this.geocodeCache.has(cacheKey)) {
        return this.geocodeCache.get(cacheKey);
      }

      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${this.apiKey}&language=pt-BR`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK' && data.results.length > 0) {
        const result = data.results[0];
        const addressComponents = result.address_components;
        
        const reverseResult = {
          formattedAddress: result.formatted_address,
          city: this.extractAddressComponent(addressComponents, 'locality') || 
                this.extractAddressComponent(addressComponents, 'administrative_area_level_2'),
          state: this.extractAddressComponent(addressComponents, 'administrative_area_level_1'),
          neighborhood: this.extractAddressComponent(addressComponents, 'sublocality') ||
                       this.extractAddressComponent(addressComponents, 'neighborhood'),
          country: this.extractAddressComponent(addressComponents, 'country'),
          postalCode: this.extractAddressComponent(addressComponents, 'postal_code'),
          placeId: result.place_id,
          coordinates: { latitude, longitude }
        };

        this.geocodeCache.set(cacheKey, reverseResult);
        return reverseResult;
      } else {
        throw new Error(`Reverse geocoding failed: ${data.status}`);
      }
    } catch (error) {
      console.error('Erro na geocodificação reversa:', error);
      return this.getMockAddress(latitude, longitude);
    }
  }

  // ========== PLACES API ==========

  async searchPlaces(query, location = null, radius = 50000) {
    try {
      if (!this.isConfigured()) {
        console.warn('Google Places API Key não configurada');
        return this.getMockPlaces(query);
      }

      const cacheKey = `search_${query}_${location ? `${location.latitude}_${location.longitude}` : 'global'}`;
      if (this.placesCache.has(cacheKey)) {
        return this.placesCache.get(cacheKey);
      }

      let url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(query)}&key=${this.placesApiKey}&language=pt-BR&components=country:br`;
      
      if (location) {
        url += `&location=${location.latitude},${location.longitude}&radius=${radius}`;
      }
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK') {
        const places = data.predictions.map(prediction => ({
          placeId: prediction.place_id,
          description: prediction.description,
          mainText: prediction.structured_formatting.main_text,
          secondaryText: prediction.structured_formatting.secondary_text,
          types: prediction.types,
          matchedSubstrings: prediction.matched_substrings
        }));

        this.placesCache.set(cacheKey, places);
        return places;
      } else {
        console.error('Erro na busca de lugares:', data.status);
        return this.getMockPlaces(query);
      }
    } catch (error) {
      console.error('Erro na busca de lugares:', error);
      return this.getMockPlaces(query);
    }
  }

  async getPlaceDetails(placeId) {
    try {
      if (!this.isConfigured()) {
        console.warn('Google Places API Key não configurada');
        return null;
      }

      const cacheKey = `details_${placeId}`;
      if (this.placesCache.has(cacheKey)) {
        return this.placesCache.get(cacheKey);
      }

      const fields = 'place_id,name,formatted_address,geometry,types,rating,price_level,photos,opening_hours,website,formatted_phone_number';
      const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=${fields}&key=${this.placesApiKey}&language=pt-BR`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK') {
        const place = data.result;
        const location = place.geometry.location;
        
        const placeDetails = {
          placeId: place.place_id,
          name: place.name,
          formattedAddress: place.formatted_address,
          latitude: location.lat,
          longitude: location.lng,
          types: place.types,
          rating: place.rating,
          priceLevel: place.price_level,
          photos: place.photos,
          openingHours: place.opening_hours,
          website: place.website,
          phoneNumber: place.formatted_phone_number,
          viewport: place.geometry.viewport
        };

        this.placesCache.set(cacheKey, placeDetails);
        return placeDetails;
      } else {
        throw new Error(`Place details failed: ${data.status}`);
      }
    } catch (error) {
      console.error('Erro ao obter detalhes do lugar:', error);
      throw error;
    }
  }

  async searchNearbyPlaces(latitude, longitude, radius = 5000, type = null) {
    try {
      if (!this.isConfigured()) {
        console.warn('Google Places API Key não configurada');
        return [];
      }

      let url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${latitude},${longitude}&radius=${radius}&key=${this.placesApiKey}&language=pt-BR`;
      
      if (type) {
        url += `&type=${type}`;
      }
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK') {
        return data.results.map(place => ({
          placeId: place.place_id,
          name: place.name,
          vicinity: place.vicinity,
          latitude: place.geometry.location.lat,
          longitude: place.geometry.location.lng,
          types: place.types,
          rating: place.rating,
          priceLevel: place.price_level,
          photos: place.photos,
          openNow: place.opening_hours?.open_now
        }));
      } else {
        console.error('Erro na busca de lugares próximos:', data.status);
        return [];
      }
    } catch (error) {
      console.error('Erro na busca de lugares próximos:', error);
      return [];
    }
  }

  // ========== DIRECTIONS API ==========

  async getDirections(origin, destination, mode = 'driving') {
    try {
      if (!this.isConfigured()) {
        console.warn('Google Maps API Key não configurada');
        return null;
      }

      const originStr = typeof origin === 'string' ? origin : `${origin.latitude},${origin.longitude}`;
      const destinationStr = typeof destination === 'string' ? destination : `${destination.latitude},${destination.longitude}`;
      
      const url = `https://maps.googleapis.com/maps/api/directions/json?origin=${encodeURIComponent(originStr)}&destination=${encodeURIComponent(destinationStr)}&mode=${mode}&key=${this.apiKey}&language=pt-BR`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status === 'OK' && data.routes.length > 0) {
        const route = data.routes[0];
        const leg = route.legs[0];
        
        return {
          distance: leg.distance,
          duration: leg.duration,
          startAddress: leg.start_address,
          endAddress: leg.end_address,
          steps: leg.steps,
          polyline: route.overview_polyline.points,
          bounds: route.bounds
        };
      } else {
        throw new Error(`Directions failed: ${data.status}`);
      }
    } catch (error) {
      console.error('Erro ao obter direções:', error);
      throw error;
    }
  }

  // ========== UTILITÁRIOS ==========

  extractAddressComponent(components, type) {
    const component = components.find(comp => comp.types.includes(type));
    return component ? component.long_name : null;
  }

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
    
    return distance;
  }

  toRad(value) {
    return value * Math.PI / 180;
  }

  // ========== CACHE MANAGEMENT ==========

  clearCache() {
    this.geocodeCache.clear();
    this.placesCache.clear();
  }

  clearGeocodeCache() {
    this.geocodeCache.clear();
  }

  clearPlacesCache() {
    this.placesCache.clear();
  }

  // ========== DADOS MOCK PARA DESENVOLVIMENTO ==========

  getMockCoordinates(address) {
    const mockData = {
      'São Paulo, SP': { latitude: -23.5505, longitude: -46.6333 },
      'Rio de Janeiro, RJ': { latitude: -22.9068, longitude: -43.1729 },
      'Belo Horizonte, MG': { latitude: -19.9191, longitude: -43.9378 },
      'Salvador, BA': { latitude: -12.9714, longitude: -38.5014 },
      'Brasília, DF': { latitude: -15.7801, longitude: -47.9292 }
    };

    const defaultLocation = { latitude: -23.5505, longitude: -46.6333 };
    const coords = mockData[address] || defaultLocation;

    return {
      ...coords,
      formattedAddress: address,
      city: address.split(',')[0],
      state: address.split(',')[1]?.trim(),
      country: 'Brasil'
    };
  }

  getMockAddress(latitude, longitude) {
    return {
      formattedAddress: 'Vila Madalena, São Paulo - SP, Brasil',
      city: 'São Paulo',
      state: 'SP',
      neighborhood: 'Vila Madalena',
      country: 'Brasil',
      postalCode: '05427-000',
      coordinates: { latitude, longitude }
    };
  }

  getMockPlaces(query) {
    const mockPlaces = [
      {
        placeId: 'mock_1',
        description: 'São Paulo, SP, Brasil',
        mainText: 'São Paulo',
        secondaryText: 'SP, Brasil',
        types: ['locality', 'political']
      },
      {
        placeId: 'mock_2',
        description: 'Vila Madalena, São Paulo - SP, Brasil',
        mainText: 'Vila Madalena',
        secondaryText: 'São Paulo - SP, Brasil',
        types: ['neighborhood', 'political']
      },
      {
        placeId: 'mock_3',
        description: 'Ipanema, Rio de Janeiro - RJ, Brasil',
        mainText: 'Ipanema',
        secondaryText: 'Rio de Janeiro - RJ, Brasil',
        types: ['neighborhood', 'political']
      }
    ];

    return mockPlaces.filter(place =>
      place.description.toLowerCase().includes(query.toLowerCase())
    );
  }
}

export default new GoogleMapsService();
