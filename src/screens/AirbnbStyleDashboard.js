import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Platform,
  SafeAreaView,
  StatusBar,
  Alert,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography, Spacing, BorderRadius, Elevations } from '../constants/Design';
import { mockFriendsData } from '../data/mockFriendsData';
import SearchBar from '../components/SearchBar';
import FriendCard from '../components/FriendCard';
import LoadingOverlay from '../components/LoadingOverlay';
import LocationService from '../services/LocationService';

const { width, height } = Dimensions.get('window');

const AirbnbStyleDashboard = ({ navigation }) => {
  const [friends, setFriends] = useState([]);
  const [filteredFriends, setFilteredFriends] = useState([]);
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showMap, setShowMap] = useState(false);
  const [userLocation, setUserLocation] = useState({
    latitude: -23.550520,
    longitude: -46.633309,
  });
  const [mapRegion, setMapRegion] = useState({
    latitude: -23.550520,
    longitude: -46.633309,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  const mapRef = useRef(null);
  const animatedHeight = useRef(new Animated.Value(0)).current;

  const categories = [
    { id: 'all', label: 'Todos', icon: 'apps' },
    { id: 'music', label: 'Música', icon: 'musical-notes' },
    { id: 'adventure', label: 'Aventura', icon: 'compass' },
    { id: 'coffee', label: 'Café', icon: 'cafe' },
    { id: 'pets', label: 'Pets', icon: 'paw' },
    { id: 'arts', label: 'Arte', icon: 'color-palette' },
    { id: 'sports', label: 'Esportes', icon: 'basketball' },
  ];

  useEffect(() => {
    loadFriends();
    getCurrentLocation();
  }, []);

  useEffect(() => {
    filterFriends();
  }, [friends, selectedCategory, searchQuery]);

  const loadFriends = async () => {
    try {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setFriends(mockFriendsData);
      setIsLoading(false);
    } catch (error) {
      console.error('Erro ao carregar friends:', error);
      Alert.alert('Erro', 'Não foi possível carregar os Friends. Tente novamente.');
      setIsLoading(false);
    }
  };

  const filterFriends = () => {
    let filtered = [...friends];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(friend =>
        friend.interests?.some(interest =>
          getCategoryInterests(selectedCategory).includes(interest.toLowerCase())
        )
      );
    }

    const searchString = String(searchQuery || '').trim();
    if (searchString) {
      const query = searchString.toLowerCase();
      filtered = filtered.filter(friend =>
        friend.name?.toLowerCase().includes(query) ||
        friend.location?.city?.toLowerCase().includes(query) ||
        friend.location?.neighborhood?.toLowerCase().includes(query) ||
        friend.interests?.some(interest => interest.toLowerCase().includes(query)) ||
        friend.bio?.toLowerCase().includes(query)
      );
    }

    setFilteredFriends(filtered);
  };

  const getCategoryInterests = (category) => {
    const categoryMap = {
      music: ['música', 'música afro'],
      adventure: ['aventura', 'trilhas', 'surf', 'esportes'],
      coffee: ['café', 'conversas'],
      pets: ['pet-friendly'],
      arts: ['arte', 'artesanato', 'fotografia'],
      sports: ['esportes', 'fitness'],
    };
    return categoryMap[category] || [];
  };

  const toggleMapView = () => {
    setShowMap(!showMap);
    Animated.timing(animatedHeight, {
      toValue: !showMap ? height * 0.6 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const getCurrentLocation = async () => {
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
  };

  const handleMarkerPress = (friend) => {
    setSelectedFriend(friend);
    
    if (mapRef.current && friend.coordinates) {
      mapRef.current.animateToRegion({
        ...friend.coordinates,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }, 1000);
    }
  };

  const handleFriendPress = (friend) => {
    navigation.navigate('FriendProfile', { friend });
  };

  const renderSearchHeader = () => (
    <View style={styles.searchHeader}>
      <View style={styles.searchContainer}>
        <LocationSearchBar
          placeholder="Para onde?"
          onLocationSelect={handleLocationSelect}
          initialValue={searchLocation}
          style={styles.locationSearch}
        />
      </View>
      
      <View style={styles.filtersRow}>
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>Qualquer semana</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.filterChip}>
          <Text style={styles.filterText}>{guests} hóspede{guests > 1 ? 's' : ''}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="options-outline" size={20} color={Colors.text.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderMapMarkers = () => {
    return filteredFriends.map((friend) => {
      if (!friend.location.coordinates) return null;
      
      return (
        <Marker
          key={friend.id}
          coordinate={friend.location.coordinates}
          onPress={() => handleMarkerPress(friend)}
        >
          <View style={[
            styles.markerContainer,
            selectedFriend?.id === friend.id && styles.selectedMarker
          ]}>
            <Text style={styles.markerPrice}>R${friend.price}</Text>
          </View>
        </Marker>
      );
    });
  };

  const renderBottomCard = () => {
    if (!selectedFriend) return null;

    return (
      <View style={styles.bottomCard}>
        <FriendCard
          friend={selectedFriend}
          onPress={() => handleFriendPress(selectedFriend)}
          style={styles.selectedFriendCard}
          showPrice={true}
        />
      </View>
    );
  };

  const renderToggleButton = () => (
    <TouchableOpacity
      style={styles.toggleButton}
      onPress={() => setShowMap(!showMap)}
    >
      <Text style={styles.toggleText}>
        {showMap ? 'Lista' : 'Mapa'}
      </Text>
      <Ionicons 
        name={showMap ? 'list' : 'map'} 
        size={16} 
        color={Colors.text.inverse} 
      />
    </TouchableOpacity>
  );

  const renderGridView = () => (
    <ScrollView
      ref={scrollViewRef}
      style={styles.gridContainer}
      contentContainerStyle={styles.gridContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.resultsHeader}>
        <Text style={styles.resultsCount}>
          {filteredFriends.length} Friends disponíveis
        </Text>
        <Text style={styles.resultsLocation}>em {searchLocation}</Text>
      </View>
      
      <View style={styles.gridWrapper}>
        {filteredFriends.map((friend, index) => (
          <FriendCard
            key={friend.id}
            friend={friend}
            onPress={() => handleFriendPress(friend)}
            style={[
              styles.gridCard,
              index % 2 === 1 && styles.rightGridCard
            ]}
            showPrice={true}
          />
        ))}
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background.primary} />
      
      {renderSearchHeader()}
      
      <View style={styles.contentContainer}>
        {showMap ? (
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
              >
                {renderMapMarkers()}
              </MapView>
            )}
            
            {renderBottomCard()}
          </View>
        ) : (
          renderGridView()
        )}
      </View>
      
      {renderToggleButton()}
    </SafeAreaView>
  );
};

// Estilo customizado do mapa (similar ao Airbnb)
const mapStyle = [
  {
    featureType: 'poi',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }]
  },
  {
    featureType: 'transit',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }]
  },
  {
    featureType: 'road',
    elementType: 'labels.icon',
    stylers: [{ visibility: 'off' }]
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  searchHeader: {
    backgroundColor: Colors.background.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow.color,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
      },
    }),
  },
  searchContainer: {
    marginBottom: Spacing.sm,
  },
  locationSearch: {
    backgroundColor: Colors.background.secondary,
    borderRadius: BorderRadius.full,
  },
  filtersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    backgroundColor: Colors.background.secondary,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  filterText: {
    ...Typography.styles.body2,
    color: Colors.text.primary,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  contentContainer: {
    flex: 1,
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    backgroundColor: Colors.background.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.medium,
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
      web: {
        boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.2)',
      },
    }),
  },
  selectedMarker: {
    backgroundColor: Colors.text.primary,
  },
  markerPrice: {
    ...Typography.styles.caption,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text.primary,
  },
  bottomCard: {
    position: 'absolute',
    bottom: Spacing.lg,
    left: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.sm,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow.color,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.3)',
      },
    }),
  },
  selectedFriendCard: {
    marginBottom: 0,
  },
  toggleButton: {
    position: 'absolute',
    bottom: Spacing.xxl,
    alignSelf: 'center',
    backgroundColor: Colors.text.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
    ...Platform.select({
      ios: {
        shadowColor: Colors.shadow.color,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0px 4px 16px rgba(0, 0, 0, 0.3)',
      },
    }),
  },
  toggleText: {
    ...Typography.styles.body2,
    color: Colors.text.inverse,
    fontWeight: Typography.fontWeight.medium,
  },
  gridContainer: {
    flex: 1,
  },
  gridContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  resultsHeader: {
    paddingVertical: Spacing.md,
  },
  resultsCount: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
  },
  resultsLocation: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  gridWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  gridCard: {
    width: (width - Spacing.md * 3) / 2,
  },
  rightGridCard: {
    // Espaçamento adicional se necessário
  },
});

export default AirbnbStyleDashboard;
