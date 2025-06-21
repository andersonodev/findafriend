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

  const handleFriendPress = (friend) => {
    navigation.navigate('FriendProfile', { friend });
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

  const changeSearchRadius = (newRadius) => {
    setSearchRadius(newRadius);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header com busca de localização */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        
        <View style={styles.searchContainer}>
          <LocationSearchBar
            placeholder="Buscar localização..."
            onLocationSelect={handleLocationSelect}
            initialValue={searchLocation}
            style={styles.locationSearch}
          />
        </View>

        <TouchableOpacity
          style={styles.filtersButton}
          onPress={() => navigation.navigate('Filters')}
        >
          <Ionicons name="options-outline" size={24} color={Colors.primary.main} />
        </TouchableOpacity>
      </View>

      {/* Filtros de raio */}
      <View style={styles.radiusFilter}>
        <Text style={styles.radiusLabel}>Raio de busca:</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.radiusOptions}
        >
          {[10, 25, 50, 100].map((radius) => (
            <TouchableOpacity
              key={radius}
              style={[
                styles.radiusOption,
                searchRadius === radius && styles.radiusOptionActive
              ]}
              onPress={() => changeSearchRadius(radius)}
            >
              <Text style={[
                styles.radiusOptionText,
                searchRadius === radius && styles.radiusOptionTextActive
              ]}>
                {radius}km
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Mapa */}
      <FriendsMapView
        friends={filteredFriends}
        onFriendPress={handleFriendPress}
        onLocationChange={handleMapRegionChange}
        initialRegion={mapRegion}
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
        <TouchableOpacity
          style={styles.bottomSheetHandle}
          onPress={toggleBottomSheet}
        >
          <View style={styles.handleIndicator} />
        </TouchableOpacity>

        {/* Conteúdo do Bottom Sheet */}
        <View style={styles.bottomSheetContent}>
          <View style={styles.bottomSheetHeader}>
            <Text style={styles.bottomSheetTitle}>
              {filteredFriends.length} Friends encontrados
            </Text>
            <Text style={styles.bottomSheetSubtitle}>
              Em um raio de {searchRadius}km
            </Text>
          </View>

          {/* Lista de Friends */}
          <ScrollView 
            style={styles.friendsList}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
          >
            {filteredFriends.map((friend) => (
              <FriendCard
                key={friend.id}
                friend={friend}
                onPress={() => handleFriendPress(friend)}
                style={styles.friendCard}
                showDistance={true}
              />
            ))}
            
            {filteredFriends.length === 0 && (
              <View style={styles.emptyState}>
                <Ionicons name="location-outline" size={60} color={Colors.text.tertiary} />
                <Text style={styles.emptyTitle}>Nenhum Friend encontrado</Text>
                <Text style={styles.emptySubtitle}>
                  Tente aumentar o raio de busca ou buscar em outra localização
                </Text>
              </View>
            )}
          </ScrollView>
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
  locationSearch: {
    height: 40,
  },
  filtersButton: {
    padding: Spacing.xs,
  },
  radiusFilter: {
    backgroundColor: Colors.background.primary,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  radiusLabel: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginRight: Spacing.md,
  },
  radiusOptions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  radiusOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.background.secondary,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  radiusOptionActive: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  radiusOptionText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  radiusOptionTextActive: {
    color: Colors.text.white,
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
    shadowRadius: 8,
  },
  bottomSheetHandle: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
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
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  emptyTitle: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  emptySubtitle: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    textAlign: 'center',
    paddingHorizontal: Spacing.md,
  },
});

export default ExploreMapScreen;
