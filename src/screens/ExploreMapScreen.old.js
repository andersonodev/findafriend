import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Text,
  Alert,
  Animated,
  Dimensions,
  ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import FriendsMapView from '../components/FriendsMapView';
import LocationSearchBar from '../components/LocationSearchBar';
import FriendCard from '../components/FriendCard';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';
import { mockFriendsData } from '../data/mockFriendsData';
import LocationService from '../services/LocationService';
import ApiService from '../services/ApiService';

const { width, height } = Dimensions.get('window');
const BOTTOM_SHEET_MIN_HEIGHT = 120;
const BOTTOM_SHEET_MAX_HEIGHT = height * 0.6;

const ExploreMapScreen = ({ navigation }) => {
  const [friends, setFriends] = useState([]);
  const [filteredFriends, setFilteredFriends] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchRadius, setSearchRadius] = useState(25); // km
  const [isLoading, setIsLoading] = useState(true);
  const [mapRegion, setMapRegion] = useState({
    latitude: -23.5505, // São Paulo por padrão
    longitude: -46.6333,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  // Bottom Sheet Animation
  const bottomSheetHeight = useState(new Animated.Value(BOTTOM_SHEET_MIN_HEIGHT))[0];
  const [isBottomSheetExpanded, setIsBottomSheetExpanded] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    filterFriends();
  }, [friends, mapRegion, searchRadius]);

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
        
        // Obter endereço da localização atual
        const address = await LocationService.reverseGeocode(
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
    } finally {
      setIsLoading(false);
    }
  };

  const loadFriendsData = async (location) => {
    try {
      const targetLocation = location || mapRegion;
      
      // Em produção, usar ApiService.getFriends()
      // const response = await ApiService.getFriends({ 
      //   location: targetLocation,
      //   radius: searchRadius 
      // });
      // setFriends(response.data);
      
      // Por agora, usar dados mock com coordenadas baseadas na localização atual
      const friendsWithCoordinates = mockFriendsData.map((friend, index) => {
        // Distribuir friends em torno da localização atual
        const radiusInDegrees = 0.05; // ~5km
        const randomLat = targetLocation.latitude + (Math.random() - 0.5) * radiusInDegrees;
        const randomLng = targetLocation.longitude + (Math.random() - 0.5) * radiusInDegrees;
        
        return {
          ...friend,
          location: {
            ...friend.location,
            coordinates: {
              latitude: randomLat,
              longitude: randomLng,
            }
          }
        };
      });
      
      setFriends(friendsWithCoordinates);
      
    } catch (error) {
      console.error('Erro ao carregar friends:', error);
      Alert.alert('Erro', 'Não foi possível carregar os Friends próximos.');
    }
  };

  const filterFriends = () => {
    let filtered = [...friends];

    // Filtrar por proximidade baseado na região atual do mapa
    const centerLocation = {
      latitude: mapRegion.latitude,
      longitude: mapRegion.longitude
    };
    
    filtered = LocationService.filterFriendsByProximity(
      filtered, 
      centerLocation, 
      searchRadius
    );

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
      
      // Recarregar friends para a nova localização
      await loadFriendsData(newRegion);
      
    } catch (error) {
      console.error('Erro ao selecionar localização:', error);
    }
  };

  const handleMapRegionChange = (region) => {
    setMapRegion(region);
  };

    setFilteredFriends(filtered);
  };

  const handleLocationChange = (location) => {
    setUserLocation(location);
  };

  const handleFriendPress = (friend) => {
    navigation.navigate('FriendProfile', { friend });
  };

  const handleSearch = (searchData) => {
    setSearchQuery(searchData.query);
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'map' ? 'list' : 'map');
  };

  const toggleBottomSheet = () => {
    const toValue = isBottomSheetExpanded 
      ? BOTTOM_SHEET_MIN_HEIGHT 
      : BOTTOM_SHEET_MAX_HEIGHT;

    Animated.spring(bottomSheetHeight, {
      toValue,
      useNativeDriver: false,
      tension: 100,
      friction: 8,
    }).start();

    setIsBottomSheetExpanded(!isBottomSheetExpanded);
  };

  // Pan Responder para o Bottom Sheet
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: (_, gestureState) => {
      return Math.abs(gestureState.dy) > 10;
    },
    onPanResponderMove: (_, gestureState) => {
      const newHeight = isBottomSheetExpanded 
        ? BOTTOM_SHEET_MAX_HEIGHT - gestureState.dy
        : BOTTOM_SHEET_MIN_HEIGHT - gestureState.dy;
      
      if (newHeight >= BOTTOM_SHEET_MIN_HEIGHT && newHeight <= BOTTOM_SHEET_MAX_HEIGHT) {
        bottomSheetHeight.setValue(newHeight);
      }
    },
    onPanResponderRelease: (_, gestureState) => {
      const threshold = (BOTTOM_SHEET_MAX_HEIGHT - BOTTOM_SHEET_MIN_HEIGHT) / 2;
      const currentHeight = isBottomSheetExpanded 
        ? BOTTOM_SHEET_MAX_HEIGHT - gestureState.dy
        : BOTTOM_SHEET_MIN_HEIGHT - gestureState.dy;

      if (currentHeight > threshold) {
        // Expandir
        Animated.spring(bottomSheetHeight, {
          toValue: BOTTOM_SHEET_MAX_HEIGHT,
          useNativeDriver: false,
        }).start();
        setIsBottomSheetExpanded(true);
      } else {
        // Contrair
        Animated.spring(bottomSheetHeight, {
          toValue: BOTTOM_SHEET_MIN_HEIGHT,
          useNativeDriver: false,
        }).start();
        setIsBottomSheetExpanded(false);
      }
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Header com busca */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        
        <View style={styles.searchContainer}>
          <SearchBar
            onSearch={handleSearch}
            placeholder="Buscar Friends próximos..."
            style={styles.searchBar}
          />
        </View>

        <TouchableOpacity
          style={styles.viewModeButton}
          onPress={toggleViewMode}
        >
          <Ionicons 
            name={viewMode === 'map' ? 'list' : 'map'} 
            size={24} 
            color={Colors.primary.main} 
          />
        </TouchableOpacity>
      </View>

      {/* Mapa */}
      <FriendsMapView
        friends={filteredFriends}
        onFriendPress={handleFriendPress}
        onLocationChange={handleLocationChange}
        showUserLocation={true}
        style={styles.map}
      />

      {/* Bottom Sheet com lista de Friends */}
      <Animated.View 
        style={[
          styles.bottomSheet,
          { height: bottomSheetHeight }
        ]}
      >
        {/* Handle do Bottom Sheet */}
        <View 
          style={styles.bottomSheetHandle}
          {...panResponder.panHandlers}
        >
          <TouchableOpacity
            style={styles.handleBar}
            onPress={toggleBottomSheet}
          >
            <View style={styles.handleIndicator} />
          </TouchableOpacity>
        </View>

        {/* Conteúdo do Bottom Sheet */}
        <View style={styles.bottomSheetContent}>
          <View style={styles.bottomSheetHeader}>
            <Text style={styles.bottomSheetTitle}>
              {filteredFriends.length} Friends encontrados
            </Text>
            {userLocation && (
              <Text style={styles.bottomSheetSubtitle}>
                Próximos a você
              </Text>
            )}
          </View>

          {/* Lista de Friends */}
          <View style={styles.friendsList}>
            {filteredFriends.slice(0, isBottomSheetExpanded ? undefined : 2).map((friend) => (
              <FriendCard
                key={friend.id}
                friend={friend}
                onPress={() => handleFriendPress(friend)}
                style={styles.friendCard}
                showDistance={true}
              />
            ))}
            
            {!isBottomSheetExpanded && filteredFriends.length > 2 && (
              <TouchableOpacity
                style={styles.showMoreButton}
                onPress={toggleBottomSheet}
              >
                <Text style={styles.showMoreText}>
                  Ver mais {filteredFriends.length - 2} Friends
                </Text>
                <Ionicons 
                  name="chevron-up" 
                  size={20} 
                  color={Colors.primary.main} 
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
    elevation: 2,
    shadowColor: Colors.shadow.default,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backButton: {
    padding: Spacing.xs,
    marginRight: Spacing.sm,
  },
  searchContainer: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  searchBar: {
    height: 40,
  },
  viewModeButton: {
    padding: Spacing.xs,
  },
  map: {
    flex: 1,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background.primary,
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
    elevation: 10,
    shadowColor: Colors.shadow.default,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  bottomSheetHandle: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  handleBar: {
    width: 50,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  handleIndicator: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border.medium,
    borderRadius: 2,
  },
  bottomSheetContent: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  bottomSheetHeader: {
    marginBottom: Spacing.md,
  },
  bottomSheetTitle: {
    ...Typography.styles.h3,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  bottomSheetSubtitle: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  friendsList: {
    flex: 1,
  },
  friendCard: {
    marginBottom: Spacing.sm,
  },
  showMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background.secondary,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.sm,
  },
  showMoreText: {
    ...Typography.styles.body1,
    color: Colors.primary.main,
    marginRight: Spacing.xs,
  },
});

export default ExploreMapScreen;
