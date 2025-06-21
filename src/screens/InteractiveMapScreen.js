import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  Dimensions,
  StatusBar,
  SafeAreaView,
  Modal,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';
import { mockFriendsData } from '../data/mockFriendsData';
import LocationService from '../services/LocationService';
import GoogleMapsService from '../services/GoogleMapsService';
import SearchBar from '../components/SearchBar';
import FriendCard from '../components/FriendCard';
import FriendMapCard from '../components/FriendMapCard';
import LoadingOverlay from '../components/LoadingOverlay';
import MapFilters from '../components/MapFilters';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = 240;
const CARD_WIDTH = width * 0.85;

const InteractiveMapScreen = ({ navigation }) => {
  // Estados principais
  const [friends, setFriends] = useState([]);
  const [filteredFriends, setFilteredFriends] = useState([]);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('map'); // 'map' ou 'list'
  
  // Estados do mapa
  const [userLocation, setUserLocation] = useState(null);
  const [mapRegion, setMapRegion] = useState({
    latitude: -23.5505,
    longitude: -46.6333,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  // Estados dos filtros
  const [activeFilters, setActiveFilters] = useState({
    priceRange: [0, 500],
    serviceTypes: [],
    rating: 0,
    distance: 25,
    availability: 'all'
  });

  // Refs para animações
  const mapRef = useRef(null);
  const cardListRef = useRef(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    filterFriends();
  }, [friends, searchQuery, activeFilters]);

  const loadInitialData = async () => {
    try {
      setIsLoading(true);
      
      // Tentar obter localização do usuário
      try {
        const location = await LocationService.getCurrentLocation();
        setUserLocation(location);
        setMapRegion({
          ...location,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
      } catch (error) {
        console.log('Usando localização padrão de São Paulo');
      }
      
      await loadFriendsData();
      
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      Alert.alert('Erro', 'Não foi possível carregar os dados. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadFriendsData = async () => {
    try {
      // Simular dados distribuídos geograficamente
      const friendsWithCoordinates = mockFriendsData.map((friend, index) => {
        const radiusInDegrees = 0.08;
        const angle = (index / mockFriendsData.length) * 2 * Math.PI;
        const randomRadius = Math.random() * radiusInDegrees;
        
        const lat = mapRegion.latitude + Math.cos(angle) * randomRadius;
        const lng = mapRegion.longitude + Math.sin(angle) * randomRadius;
        
        return {
          ...friend,
          location: {
            ...friend.location,
            coordinates: {
              latitude: lat,
              longitude: lng,
            }
          },
          distance: LocationService.calculateDistance(
            mapRegion.latitude,
            mapRegion.longitude,
            lat,
            lng
          )
        };
      });
      
      setFriends(friendsWithCoordinates);
      
    } catch (error) {
      console.error('Erro ao carregar friends:', error);
    }
  };

  const filterFriends = () => {
    let filtered = [...friends];

    // Filtro de busca
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(friend =>
        friend.name?.toLowerCase().includes(query) ||
        friend.location?.city?.toLowerCase().includes(query) ||
        friend.interests?.some(interest => interest.toLowerCase().includes(query))
      );
    }

    // Filtro de preço
    filtered = filtered.filter(friend => 
      friend.pricePerHour >= activeFilters.priceRange[0] && 
      friend.pricePerHour <= activeFilters.priceRange[1]
    );

    // Filtro de avaliação
    if (activeFilters.rating > 0) {
      filtered = filtered.filter(friend => friend.rating >= activeFilters.rating);
    }

    // Filtro de distância
    if (userLocation) {
      filtered = filtered.filter(friend => friend.distance <= activeFilters.distance);
    }

    setFilteredFriends(filtered.sort((a, b) => a.distance - b.distance));
  };

  const handleMarkerPress = (friend, index) => {
    setSelectedFriend(friend);
    
    // Animar para o card correspondente
    if (cardListRef.current && viewMode === 'map') {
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

  const handleLocationPress = async () => {
    try {
      const location = await LocationService.getCurrentLocation();
      setUserLocation(location);
      
      if (mapRef.current) {
        mapRef.current.animateToRegion({
          ...location,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }, 1000);
      }
      
      setMapRegion({
        ...location,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      });
      
      await loadFriendsData();
      
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível obter sua localização.');
    }
  };

  const onCardScroll = (event) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const cardIndex = Math.round(contentOffset.x / CARD_WIDTH);
    
    if (cardIndex >= 0 && cardIndex < filteredFriends.length) {
      const friend = filteredFriends[cardIndex];
      setSelectedFriend(friend);
      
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
          <Text style={styles.markerPrice}>R${friend.pricePerHour}</Text>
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

  const renderMapView = () => (
    <View style={styles.mapContainer}>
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

      {/* Cards horizontais na parte inferior */}
      <View style={styles.cardsContainer}>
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
          contentInset={{
            top: 0,
            left: (width - CARD_WIDTH) / 2,
            bottom: 0,
            right: (width - CARD_WIDTH) / 2
          }}
          contentContainerStyle={{
            paddingHorizontal: Platform.OS === 'android' ? (width - CARD_WIDTH) / 2 : 0
          }}
        />
      </View>
    </View>
  );

  const renderListView = () => (
    <ScrollView style={styles.listContainer} showsVerticalScrollIndicator={false}>
      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>
          {filteredFriends.length} Friends encontrados
        </Text>
      </View>
      
      {filteredFriends.map((friend) => (
        <FriendCard
          key={friend.id}
          friend={friend}
          onPress={() => handleCardPress(friend)}
          showDistance={true}
          style={styles.listItem}
        />
      ))}
    </ScrollView>
  );

  if (isLoading) {
    return <LoadingOverlay message="Carregando mapa..." />;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Header */}
      <SafeAreaView style={styles.header}>
        <View style={styles.searchContainer}>
          <SearchBar
            placeholder="Buscar Friends..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchBar}
          />
        </View>
        
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.filtersButton}
            onPress={() => setShowFilters(true)}
          >
            <Ionicons name="options-outline" size={24} color={Colors.text.primary} />
            {(activeFilters.serviceTypes.length > 0 || activeFilters.rating > 0) && (
              <View style={styles.filtersBadge} />
            )}
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.viewToggleButton}
            onPress={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
          >
            <Ionicons 
              name={viewMode === 'map' ? 'list' : 'map'} 
              size={24} 
              color={Colors.text.primary} 
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Indicador de resultados */}
      <View style={styles.resultsIndicator}>
        <Text style={styles.resultsText}>
          {filteredFriends.length} Friends próximos
        </Text>
      </View>

      {/* Conteúdo principal */}
      {viewMode === 'map' ? renderMapView() : renderListView()}

      {/* Botão de localização */}
      <TouchableOpacity
        style={[styles.locationButton, { bottom: viewMode === 'map' ? 320 : 100 }]}
        onPress={handleLocationPress}
      >
        <Ionicons name="locate" size={24} color={Colors.primary.main} />
      </TouchableOpacity>

      {/* Modal de filtros */}
      <MapFilters
        visible={showFilters}
        onClose={() => setShowFilters(false)}
        filters={activeFilters}
        onFiltersChange={setActiveFilters}
        onApply={() => setShowFilters(false)}
        onClear={() => setShowFilters(false)}
      />
    </View>
  );
};

// Estilo personalizado do mapa (inspirado no Airbnb)
const mapStyle = [
  {
    "featureType": "poi",
    "elementType": "labels",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "featureType": "transit",
    "elementType": "labels.icon",
    "stylers": [{ "visibility": "off" }]
  },
  {
    "featureType": "road",
    "elementType": "geometry",
    "stylers": [{ "color": "#f5f1e6" }]
  },
  {
    "featureType": "water",
    "elementType": "geometry",
    "stylers": [{ "color": "#c9c9c9" }]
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
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow.color,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  searchContainer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  searchBar: {
    marginBottom: 0,
  },
  headerActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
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
  viewToggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary.main,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  resultsIndicator: {
    position: 'absolute',
    top: 120,
    left: Spacing.md,
    zIndex: 1000,
    backgroundColor: Colors.background.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow.color,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  resultsText: {
    ...Typography.styles.body2,
    fontWeight: Typography.fontWeight.medium,
    color: Colors.text.primary,
  },
  mapContainer: {
    flex: 1,
  },
  map: {
    flex: 1,
    marginTop: 140, // Altura do header
  },
  cardsContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
  },
  card: {
    // Estilo movido para FriendMapCard
  },
  markerContainer: {
    backgroundColor: Colors.background.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: Colors.primary.main,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow.color,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  selectedMarker: {
    backgroundColor: Colors.primary.main,
    transform: [{ scale: 1.1 }],
  },
  markerPrice: {
    ...Typography.styles.caption,
    fontWeight: Typography.fontWeight.bold,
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
    borderTopColor: Colors.primary.main,
  },
  listContainer: {
    flex: 1,
    marginTop: 140,
    paddingHorizontal: Spacing.md,
  },
  listHeader: {
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  listTitle: {
    ...Typography.styles.h3,
    color: Colors.text.primary,
  },
  listItem: {
    marginBottom: Spacing.md,
  },
  locationButton: {
    position: 'absolute',
    right: Spacing.md,
    backgroundColor: Colors.background.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow.color,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
});

export default InteractiveMapScreen;
