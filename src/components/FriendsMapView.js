import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';
import LocationService from '../services/LocationService';

const { width, height } = Dimensions.get('window');

let NativeMapView, Marker, Callout, PROVIDER_GOOGLE;
let FriendsMapViewWeb;
if (Platform.OS === 'web') {
  FriendsMapViewWeb = require('./FriendsMapViewWeb').default;
} else {
  const maps = require('react-native-maps');
  NativeMapView = maps.default;
  Marker = maps.Marker;
  Callout = maps.Callout;
  PROVIDER_GOOGLE = maps.PROVIDER_GOOGLE;
}

const FriendsMapView = (props) => {
  const mapRef = useRef(null);
  const [userLocation, setUserLocation] = useState(null);
  const [region, setRegion] = useState(props.initialRegion || {
    latitude: -23.5505, // São Paulo por padrão
    longitude: -46.6333,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (props.showUserLocation) {
      getCurrentLocation();
    } else {
      setIsLoading(false);
    }
  }, [props.showUserLocation]);

  const getCurrentLocation = async () => {
    try {
      setIsLoading(true);
      const location = await LocationService.getCurrentLocation();
      
      setUserLocation(location);
      
      const newRegion = {
        ...location,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      };
      
      setRegion(newRegion);
      
      if (props.onLocationChange) {
        props.onLocationChange(location);
      }
      
    } catch (error) {
      console.error('Erro ao obter localização:', error);
      Alert.alert(
        'Localização',
        'Não foi possível obter sua localização. Usando localização padrão.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegionChange = (newRegion) => {
    setRegion(newRegion);
    if (props.onLocationChange) {
      props.onLocationChange({
        latitude: newRegion.latitude,
        longitude: newRegion.longitude
      });
    }
  };

  const centerOnUser = () => {
    if (userLocation && mapRef.current) {
      mapRef.current.animateToRegion({
        ...userLocation,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      }, 1000);
    }
  };

  const centerOnFriend = (friend) => {
    if (friend.location?.coordinates && mapRef.current) {
      mapRef.current.animateToRegion({
        ...friend.location.coordinates,
        latitudeDelta: 0.0122,
        longitudeDelta: 0.0121,
      }, 1000);
    }
  };

  const renderFriendMarker = (friend) => {
    if (!friend.location?.coordinates) return null;

    return (
      <Marker
        key={friend.id}
        coordinate={friend.location.coordinates}
        onPress={() => centerOnFriend(friend)}
      >
        <View style={styles.markerContainer}>
          <Image
            source={{ uri: friend.profilePicture }}
            style={styles.markerImage}
          />
          <View style={styles.markerBadge}>
            <Text style={styles.markerPrice}>R${friend.pricePerHour}</Text>
          </View>
        </View>
        
        <Callout
          style={styles.callout}
          onPress={() => props.onFriendPress && props.onFriendPress(friend)}
        >
          <View style={styles.calloutContent}>
            <Image
              source={{ uri: friend.profilePicture }}
              style={styles.calloutImage}
            />
            <View style={styles.calloutInfo}>
              <Text style={styles.calloutName}>{friend.name}</Text>
              <View style={styles.calloutRating}>
                <Ionicons name="star" size={14} color={Colors.accent.yellow} />
                <Text style={styles.calloutRatingText}>
                  {friend.rating} ({friend.reviewsCount})
                </Text>
              </View>
              <Text style={styles.calloutPrice}>
                R${friend.pricePerHour}/hora
              </Text>
              {friend.distance && (
                <Text style={styles.calloutDistance}>
                  {friend.distance.toFixed(1)}km de distância
                </Text>
              )}
            </View>
          </View>
        </Callout>
      </Marker>
    );
  };

  if (isLoading) {
    return (
      <View style={[styles.container, styles.loadingContainer, props.style]}>
        <Text style={styles.loadingText}>Carregando mapa...</Text>
      </View>
    );
  }

  if (Platform.OS === 'web') {
    // Renderiza o mapa web
    return <FriendsMapViewWeb {...props} />;
  }

  // Substituir MapView por NativeMapView
  return (
    <View style={[styles.container, props.style]}>
      <NativeMapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        region={region}
        onRegionChangeComplete={handleRegionChange}
        showsUserLocation={props.showUserLocation}
        showsMyLocationButton={false}
        showsCompass={true}
        showsScale={true}
        loadingEnabled={true}
        loadingIndicatorColor={Colors.primary.main}
        customMapStyle={mapStyle}
      >
        {props.friends.map(renderFriendMarker)}
      </NativeMapView>

      {/* Botão para centralizar na localização do usuário */}
      {props.showUserLocation && userLocation && (
        <TouchableOpacity
          style={styles.centerButton}
          onPress={centerOnUser}
        >
          <Ionicons name="locate" size={24} color={Colors.primary.main} />
        </TouchableOpacity>
      )}

      {/* Indicador de área de busca */}
      <View style={styles.searchIndicator}>
        <Text style={styles.searchIndicatorText}>
          {props.friends.length} Friends nesta área
        </Text>
      </View>
    </View>
  );
};

// Estilo personalizado do mapa (opcional)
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
  }
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
  },
  map: {
    flex: 1,
  },
  markerContainer: {
    alignItems: 'center',
  },
  markerImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    borderColor: Colors.primary.main,
  },
  markerBadge: {
    position: 'absolute',
    bottom: -8,
    backgroundColor: Colors.primary.main,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.background.primary,
  },
  markerPrice: {
    ...Typography.styles.caption,
    color: Colors.text.white,
    fontWeight: 'bold',
  },
  callout: {
    width: 250,
    minHeight: 80,
  },
  calloutContent: {
    flexDirection: 'row',
    padding: Spacing.sm,
  },
  calloutImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: Spacing.sm,
  },
  calloutInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  calloutName: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  calloutRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  calloutRatingText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginLeft: 4,
  },
  calloutPrice: {
    ...Typography.styles.body2,
    color: Colors.primary.main,
    fontWeight: 'bold',
    marginBottom: Spacing.xs,
  },
  calloutDistance: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
  },
  centerButton: {
    position: 'absolute',
    bottom: 100,
    right: Spacing.md,
    backgroundColor: Colors.background.primary,
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: Colors.shadow.default,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  searchIndicator: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.background.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    elevation: 3,
    shadowColor: Colors.shadow.default,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  searchIndicatorText: {
    ...Typography.styles.body2,
    color: Colors.text.primary,
    textAlign: 'center',
  },
});

export default FriendsMapView;
