import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Text,
  Animated,
  Dimensions,
  ScrollView,
  StatusBar,
  Modal,
  Alert,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import LocationSearchBar from '../components/LocationSearchBar';
import FriendMapCard from '../components/FriendMapCard';
import MapFilters from '../components/MapFilters';
import PriceRangeSlider from '../components/PriceRangeSlider';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';
import { mockFriendsData } from '../data/mockFriendsData';
import LocationService from '../services/LocationService';
import GoogleMapsService from '../services/GoogleMapsService';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = 240;
const CARD_WIDTH = width * 0.8;

const MapExploreScreen = ({ navigation }) => {
  // Estados principais
  const [friends, setFriends] = useState([]);
  const [filteredFriends, setFilteredFriends] = useState([]);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [searchLocation, setSearchLocation] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  
  // Estados do mapa
  const [mapRegion, setMapRegion] = useState({
    latitude: -23.5505,
    longitude: -46.6333,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  // Estados dos filtros
  const [activeFilters, setActiveFilters] = useState({
    priceRange: [50, 500],
    serviceTypes: [],
    rating: 0,
    availability: 'all',
    distance: 25
  });

  // Animações
  const scrollX = useRef(new Animated.Value(0)).current;
  const mapAnimation = useRef(new Animated.Value(0)).current;
  const cardListRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    filterFriends();
  }, [friends, activeFilters, mapRegion]);

  const loadInitialData = async () => {
    try {
      // Tentar obter localização do usuário
      try {
        const location = await LocationService.getCurrentLocation();
        setUserLocation(location);
        setMapRegion({
          ...location,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
        
        const address = await GoogleMapsService.reverseGeocode(
          location.latitude,
          location.longitude
        );
        if (address) {
          setSearchLocation(address.city + ', ' + address.state);
        }
      } catch (error) {
        console.log('Localização não disponível, usando padrão');
      }
      
      await loadFriendsData();
      
    } catch (error) {
      console.error('Erro ao carregar dados iniciais:', error);
    }
  };

  const loadFriendsData = async (location) => {
    try {
      const targetLocation = location || mapRegion;
      
      // Simular dados com coordenadas reais distribuídas
      const friendsWithCoordinates = mockFriendsData.map((friend, index) => {
        const radiusInDegrees = 0.08;
        const angle = (index / mockFriendsData.length) * 2 * Math.PI;
        const randomRadius = Math.random() * radiusInDegrees;
        
        const lat = targetLocation.latitude + Math.cos(angle) * randomRadius;
        const lng = targetLocation.longitude + Math.sin(angle) * randomRadius;
        
        return {
          ...friend,
          location: {
            ...friend.location,
            coordinates: {
              latitude: lat,
              longitude: lng,
            }
          },
          // Adicionar dados extras para o mapa
          mapPrice: friend.pricePerHour,
          isSuperhost: Math.random() > 0.7,
          instantBook: Math.random() > 0.5,
        };
      });
      
      setFriends(friendsWithCoordinates);
      
    } catch (error) {
      console.error('Erro ao carregar friends:', error);
    }
  };

  const filterFriends = () => {
    let filtered = [...friends];

    // Filtrar por preço
    filtered = filtered.filter(friend => 
      friend.pricePerHour >= activeFilters.priceRange[0] && 
      friend.pricePerHour <= activeFilters.priceRange[1]
    );

    // Filtrar por avaliação
    if (activeFilters.rating > 0) {
      filtered = filtered.filter(friend => friend.rating >= activeFilters.rating);
    }

    // Filtrar por proximidade
    if (userLocation) {
      filtered = LocationService.filterFriendsByProximity(
        filtered, 
        userLocation, 
        activeFilters.distance
      );
    }

    // Filtrar por tipos de serviço
    if (activeFilters.serviceTypes.length > 0) {
      filtered = filtered.filter(friend =>
        friend.services.some(service =>
          activeFilters.serviceTypes.includes(service.type)
        )
      );
    }

    setFilteredFriends(filtered);
  };

  const handleLocationSelect = async (location) => {
    try {
      const newRegion = {
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      };
      
      setMapRegion(newRegion);
      setSearchLocation(location.address);
      
      // Animar mapa para nova localização
      if (mapRef.current) {
        mapRef.current.animateToRegion(newRegion, 1000);
      }
      
      await loadFriendsData(newRegion);
      
    } catch (error) {
      console.error('Erro ao selecionar localização:', error);
    }
  };

  const handleMarkerPress = (friend, index) => {
    setSelectedFriend(friend);
    
    // Animar para o card correspondente
    if (cardListRef.current) {
      cardListRef.current.scrollToOffset({
        offset: index * CARD_WIDTH,
        animated: true,
      });
    }

    // Centralizar mapa no marker
    if (mapRef.current && friend.location?.coordinates) {
      mapRef.current.animateToRegion({
        ...friend.location.coordinates,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }, 1000);
    }
  };

  const handleCardPress = (friend) => {
    navigation.navigate('FriendProfile', { friend });
  };

  const onCardScroll = (event) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const cardIndex = Math.round(contentOffset.x / CARD_WIDTH);
    
    if (cardIndex >= 0 && cardIndex < filteredFriends.length) {
      const friend = filteredFriends[cardIndex];
      setSelectedFriend(friend);
      
      // Animar mapa para o friend selecionado
      if (mapRef.current && friend.location?.coordinates) {
        mapRef.current.animateToRegion({
          ...friend.location.coordinates,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }, 1000);
      }
    }
  };

  const renderMarker = (friend, index) => {
    const isSelected = selectedFriend?.id === friend.id;
    
    return (
      <Marker
        key={friend.id}
        coordinate={friend.location.coordinates}
        onPress={() => handleMarkerPress(friend, index)}
      >
        <View style={[
          styles.markerContainer,
          isSelected && styles.selectedMarker
        ]}>
          <View style={styles.markerInner}>
            <Text style={styles.markerPrice}>R${friend.mapPrice}</Text>
          </View>
          {isSelected && <View style={styles.markerArrow} />}
        </View>
      </Marker>
    );
  };

  const renderFriendCard = ({ item, index }) => (
    <FriendMapCard
      friend={item}
      onPress={() => handleCardPress(item)}
      style={styles.card}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Header com busca */}
      <SafeAreaView style={styles.header}>
        <View style={styles.searchSection}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
          </TouchableOpacity>
          
          <View style={styles.searchContainer}>
            <LocationSearchBar
              placeholder="Para onde você quer ir?"
              onLocationSelect={handleLocationSelect}
              initialValue={searchLocation}
              style={styles.locationSearch}
            />
          </View>

          <TouchableOpacity
            style={styles.filtersButton}
            onPress={() => setShowFilters(true)}
          >
            <Ionicons name="options-outline" size={24} color={Colors.text.primary} />
            {(activeFilters.serviceTypes.length > 0 || activeFilters.rating > 0) && (
              <View style={styles.filtersBadge} />
            )}
          </TouchableOpacity>
        </View>

        {/* Contadores e informações */}
        <View style={styles.infoSection}>
          <Text style={styles.resultsText}>
            {filteredFriends.length} Friends encontrados
          </Text>
          <Text style={styles.locationText}>
            {searchLocation || 'São Paulo, SP'}
          </Text>
        </View>
      </SafeAreaView>

      {/* Mapa */}
      {Platform.OS === 'web' ? (
        <Text>Mapa não suportado na web ainda.</Text>
      ) : (
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          region={mapRegion}
          onRegionChangeComplete={setMapRegion}
          showsUserLocation={true}
          showsMyLocationButton={false}
          customMapStyle={mapStyle}
          zoomEnabled={true}
          scrollEnabled={true}
          pitchEnabled={true}
          rotateEnabled={true}
        >
          {filteredFriends.map(renderMarker)}
        </MapView>
      )}

      {/* Lista de cards na parte inferior */}
      <View style={styles.cardContainer}>
        <Animated.FlatList
          ref={cardListRef}
          data={filteredFriends}
          renderItem={renderFriendCard}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH}
          decelerationRate="fast"
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { 
              useNativeDriver: false,
              listener: onCardScroll 
            }
          )}
          contentContainerStyle={styles.cardList}
        />
      </View>

      {/* Botão de localização atual */}
      <TouchableOpacity
        style={styles.locationButton}
        onPress={loadInitialData}
      >
        <Ionicons name="locate" size={24} color={Colors.primary.main} />
      </TouchableOpacity>

      {/* Modal de filtros */}
      <Modal
        visible={showFilters}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowFilters(false)}
      >
        <MapFilters
          filters={activeFilters}
          onFiltersChange={setActiveFilters}
          onClose={() => setShowFilters(false)}
          onApply={() => {
            setShowFilters(false);
            filterFriends();
          }}
        />
      </Modal>
    </View>
  );
};

// Estilo personalizado do mapa (inspirado no Airbnb)
const mapStyle = [
  {
    featureType: 'poi',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }]
  },
  {
    featureType: 'transit',
    elementType: 'labels.icon',
    stylers: [{ visibility: 'off' }]
  },
  {
    featureType: 'road',
    elementType: 'labels.icon',
    stylers: [{ visibility: 'off' }]
  }
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: Colors.background.primary,
    borderBottomLeftRadius: BorderRadius.lg,
    borderBottomRightRadius: BorderRadius.lg,
    ...Colors.shadow.default,
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
  },
  backButton: {
    padding: Spacing.xs,
    marginRight: Spacing.sm,
  },
  searchContainer: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  locationSearch: {
    height: 48,
  },
  filtersButton: {
    padding: Spacing.xs,
    position: 'relative',
  },
  filtersBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary.main,
  },
  infoSection: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
  },
  resultsText: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  locationText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  map: {
    flex: 1,
    marginTop: 140, // Altura do header
  },
  markerContainer: {
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.full,
    borderWidth: 2,
    borderColor: Colors.primary.main,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    ...Colors.shadow.medium,
  },
  selectedMarker: {
    borderColor: Colors.accent.orange,
    backgroundColor: Colors.accent.orange,
    transform: [{ scale: 1.1 }],
  },
  markerInner: {
    alignItems: 'center',
  },
  markerPrice: {
    ...Typography.styles.caption,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  markerArrow: {
    position: 'absolute',
    bottom: -8,
    left: '50%',
    marginLeft: -4,
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Colors.accent.orange,
  },
  cardContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: Spacing.lg,
  },
  cardList: {
    paddingLeft: (width - CARD_WIDTH) / 2,
    paddingRight: (width - CARD_WIDTH) / 2,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginHorizontal: Spacing.sm,
  },
  locationButton: {
    position: 'absolute',
    bottom: CARD_HEIGHT + Spacing.xl,
    right: Spacing.md,
    backgroundColor: Colors.background.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    ...Colors.shadow.medium,
  },
});

export default MapExploreScreen;
