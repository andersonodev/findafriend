import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  Animated,
  PanResponder,
  Platform,
} from 'react-native';

let MapView, Marker, PROVIDER_GOOGLE, Region;
if (Platform.OS !== 'web') {
  const maps = require('react-native-maps');
  MapView = maps.default;
  Marker = maps.Marker;
  PROVIDER_GOOGLE = maps.PROVIDER_GOOGLE;
  Region = maps.Region;
}
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';

const { width, height } = Dimensions.get('window');
const CARD_HEIGHT = 280;
const CARD_WIDTH = width * 0.8;
const SPACING_FOR_CARD_INSET = width * 0.1 - 10;

const AirbnbStyleMap = ({ 
  friends = [], 
  onFriendPress,
  onLocationChange,
  initialRegion,
  showUserLocation = true,
  style 
}) => {
  const mapRef = useRef(null);
  const scrollViewRef = useRef(null);
  const mapAnimation = useRef(new Animated.Value(0)).current;
  
  const [region, setRegion] = useState(initialRegion || {
    latitude: -23.5505,
    longitude: -46.6333,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  
  const [selectedFriendIndex, setSelectedFriendIndex] = useState(0);
  const [showList, setShowList] = useState(false);

  // Configurar animação do mapa
  useEffect(() => {
    mapAnimation.addListener(({ value }) => {
      let index = Math.floor(value / CARD_WIDTH + 0.3);
      if (index >= friends.length) {
        index = friends.length - 1;
      }
      if (index <= 0) {
        index = 0;
      }

      clearTimeout(regionTimeout);
      const regionTimeout = setTimeout(() => {
        if (friends[index] && friends[index].location?.coordinates) {
          const coordinate = friends[index].location.coordinates;
          mapRef.current?.animateToRegion(
            {
              ...coordinate,
              latitudeDelta: region.latitudeDelta,
              longitudeDelta: region.longitudeDelta,
            },
            350
          );
        }
      }, 10);
    });

    return () => {
      mapAnimation.removeAllListeners();
    };
  }, [friends, region]);

  const interpolations = friends.map((friend, index) => {
    const inputRange = [
      (index - 1) * CARD_WIDTH,
      index * CARD_WIDTH,
      ((index + 1) * CARD_WIDTH),
    ];

    const scale = mapAnimation.interpolate({
      inputRange,
      outputRange: [1, 1.5, 1],
      extrapolate: 'clamp',
    });

    return { scale };
  });

  const onMarkerPress = (mapEventData) => {
    const markerID = mapEventData._targetInst.return.key;
    let x = (markerID * CARD_WIDTH) + (markerID * 20);
    if (Platform.OS === 'ios') {
      x = x - SPACING_FOR_CARD_INSET;
    }

    scrollViewRef.current?.scrollTo({ x: x, y: 0, animated: true });
  };

  const renderFriendCard = (friend, index) => (
    <View style={styles.card} key={friend.id}>
      <TouchableOpacity
        onPress={() => onFriendPress && onFriendPress(friend)}
        style={styles.cardTouchable}
      >
        {/* Imagem do Friend */}
        <View style={styles.cardImageContainer}>
          <Image
            source={{ uri: friend.profilePicture }}
            style={styles.cardImage}
            resizeMode="cover"
          />
          <View style={styles.cardImageOverlay}>
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={14} color={Colors.accent.yellow} />
              <Text style={styles.ratingText}>{friend.rating}</Text>
            </View>
            {friend.isOnline && (
              <View style={styles.onlineIndicator}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>Online</Text>
              </View>
            )}
          </View>
        </View>

        {/* Informações do Friend */}
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {friend.name}
          </Text>
          
          <Text style={styles.cardLocation} numberOfLines={1}>
            {friend.location?.city || 'São Paulo'}, {friend.location?.state || 'SP'}
          </Text>

          <View style={styles.cardTags}>
            {friend.interests.slice(0, 3).map((interest, idx) => (
              <View key={idx} style={styles.tag}>
                <Text style={styles.tagText}>{interest}</Text>
              </View>
            ))}
          </View>

          <View style={styles.cardFooter}>
            <View style={styles.priceContainer}>
              <Text style={styles.priceLabel}>A partir de</Text>
              <Text style={styles.price}>R${friend.pricePerHour}/hora</Text>
            </View>
            
            {friend.distance && (
              <Text style={styles.distance}>
                {friend.distance.toFixed(1)}km
              </Text>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderMarker = (friend, index) => {
    if (!friend.location?.coordinates) return null;

    const scaleStyle = {
      transform: [{ scale: interpolations[index].scale }],
    };

    return (
      <Marker
        key={friend.id}
        coordinate={friend.location.coordinates}
        onPress={onMarkerPress}
      >
        <Animated.View style={[styles.markerWrap, scaleStyle]}>
          <Animated.Image
            source={{ uri: friend.profilePicture }}
            style={styles.markerImage}
            resizeMode="cover"
          />
          <View style={styles.markerPriceContainer}>
            <Text style={styles.markerPrice}>R${friend.pricePerHour}</Text>
          </View>
        </Animated.View>
      </Marker>
    );
  };

  const toggleView = () => {
    setShowList(!showList);
  };

  return (
    <View style={[styles.container, style]}>
      {/* Mapa */}
      {Platform.OS === 'web' ? (
        <Text>Mapa não suportado na web ainda.</Text>
      ) : (
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          region={region}
          onRegionChangeComplete={(newRegion) => {
            setRegion(newRegion);
            onLocationChange && onLocationChange(newRegion);
          }}
          showsUserLocation={showUserLocation}
          showsMyLocationButton={false}
          showsCompass={false}
          scrollEnabled={true}
          zoomEnabled={true}
          pitchEnabled={true}
          rotateEnabled={true}
          customMapStyle={mapStyle}
        >
          {friends.map(renderMarker)}
        </MapView>
      )}

      {/* Controles do Mapa */}
      <View style={styles.mapControls}>
        {/* Botão de localização */}
        <TouchableOpacity style={styles.locationButton}>
          <Ionicons name="locate" size={24} color={Colors.primary.main} />
        </TouchableOpacity>

        {/* Botão de alternar visualização */}
        <TouchableOpacity style={styles.viewToggleButton} onPress={toggleView}>
          <Ionicons 
            name={showList ? "map" : "list"} 
            size={24} 
            color={Colors.primary.main} 
          />
        </TouchableOpacity>
      </View>

      {/* Cards dos Friends (estilo Airbnb) */}
      {!showList && (
        <View style={styles.cardsContainer}>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            scrollEventThrottle={1}
            showsHorizontalScrollIndicator={false}
            snapToInterval={CARD_WIDTH + 20}
            snapToAlignment="center"
            contentInset={{
              top: 0,
              left: SPACING_FOR_CARD_INSET,
              bottom: 0,
              right: SPACING_FOR_CARD_INSET
            }}
            contentContainerStyle={{
              paddingHorizontal: Platform.OS === 'android' ? SPACING_FOR_CARD_INSET : 0
            }}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: mapAnimation } } }],
              { useNativeDriver: Platform.OS !== 'web' }
            )}
          >
            {friends.map(renderFriendCard)}
          </ScrollView>
        </View>
      )}

      {/* Lista vertical */}
      {showList && (
        <View style={styles.listContainer}>
          <View style={styles.listHeader}>
            <Text style={styles.listTitle}>
              {friends.length} Friends encontrados
            </Text>
            <TouchableOpacity onPress={toggleView}>
              <Ionicons name="close" size={24} color={Colors.text.primary} />
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {friends.map((friend, index) => (
              <TouchableOpacity
                key={friend.id}
                style={styles.listItem}
                onPress={() => onFriendPress && onFriendPress(friend)}
              >
                <Image
                  source={{ uri: friend.profilePicture }}
                  style={styles.listItemImage}
                />
                <View style={styles.listItemContent}>
                  <Text style={styles.listItemName}>{friend.name}</Text>
                  <Text style={styles.listItemLocation}>
                    {friend.location?.city}, {friend.location?.state}
                  </Text>
                  <View style={styles.listItemFooter}>
                    <View style={styles.listItemRating}>
                      <Ionicons name="star" size={12} color={Colors.accent.yellow} />
                      <Text style={styles.listItemRatingText}>{friend.rating}</Text>
                    </View>
                    <Text style={styles.listItemPrice}>R${friend.pricePerHour}/h</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Indicador de resultados */}
      <View style={styles.resultsIndicator}>
        <Text style={styles.resultsText}>
          {friends.length} Friends próximos
        </Text>
      </View>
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
    "stylers": [{ "color": "#c9c9c9" }]
  }
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  // Controles do mapa
  mapControls: {
    position: 'absolute',
    top: 60,
    right: 20,
    flexDirection: 'column',
    gap: 10,
  },
  locationButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: Colors.shadow.color,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  viewToggleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: Colors.shadow.color,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  // Marcadores do mapa
  markerWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 80,
  },
  markerImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    borderColor: Colors.background.primary,
  },
  markerPriceContainer: {
    backgroundColor: Colors.background.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: -5,
    elevation: 2,
    shadowColor: Colors.shadow.color,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2,
  },
  markerPrice: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  // Cards horizontais (estilo Airbnb)
  cardsContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
  },
  card: {
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    marginHorizontal: 10,
    height: CARD_HEIGHT,
    width: CARD_WIDTH,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: Colors.shadow.color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cardTouchable: {
    flex: 1,
  },
  cardImageContainer: {
    height: 160,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardImageOverlay: {
    position: 'absolute',
    top: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    color: Colors.text.white,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  onlineIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.success.main,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.text.white,
    marginRight: 4,
  },
  onlineText: {
    color: Colors.text.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  cardContent: {
    padding: 16,
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  cardLocation: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 8,
  },
  cardTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  tag: {
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: {
    fontSize: 11,
    color: Colors.text.secondary,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    fontSize: 12,
    color: Colors.text.secondary,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary.main,
  },
  distance: {
    fontSize: 12,
    color: Colors.text.tertiary,
  },
  // Lista vertical
  listContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.6,
    backgroundColor: Colors.background.primary,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    elevation: 10,
    shadowColor: Colors.shadow.color,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  list: {
    flex: 1,
  },
  listItem: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  listItemImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  listItemContent: {
    flex: 1,
    justifyContent: 'center',
  },
  listItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  listItemLocation: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 6,
  },
  listItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  listItemRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  listItemRatingText: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginLeft: 4,
  },
  listItemPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.primary.main,
  },
  // Indicador de resultados
  resultsIndicator: {
    position: 'absolute',
    top: 120,
    left: 20,
    backgroundColor: Colors.background.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: BorderRadius.md,
    elevation: 3,
    shadowColor: Colors.shadow.color,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  resultsText: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text.primary,
  },
});

export default AirbnbStyleMap;
