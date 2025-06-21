import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Elevations, Spacing, BorderRadius, Typography } from '../constants/Design';

const { width: screenWidth } = Dimensions.get('window');
const cardWidth = (screenWidth - (Spacing.md * 3)) / 2; // 2 columns with spacing

const FriendCard = ({ friend, onPress, onFavorite, style }) => {
  const [isFavorited, setIsFavorited] = useState(friend.isFavorited || false);

  const handleFavoritePress = () => {
    setIsFavorited(!isFavorited);
    onFavorite && onFavorite(friend.id, !isFavorited);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons key={i} name="star" size={12} color="#FFD700" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={12} color="#FFD700" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons key={`empty-${i}`} name="star-outline" size={12} color="#FFD700" />
      );
    }

    return stars;
  };

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={() => onPress(friend)}
      activeOpacity={0.8}
    >
      {/* Imagem principal */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: friend.profilePicture }}
          style={styles.image}
          resizeMode="cover"
        />
        
        {/* Badge de verificação */}
        {friend.isVerified && (
          <View style={styles.verifiedBadge}>
            <MaterialCommunityIcons
              name="check-decagram"
              size={16}
              color={Colors.success.main}
            />
          </View>
        )}

        {/* Botão de favoritar */}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleFavoritePress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={isFavorited ? "heart" : "heart-outline"}
            size={20}
            color={isFavorited ? Colors.error.main : Colors.text.inverse}
          />
        </TouchableOpacity>

        {/* Badge de status online */}
        {friend.isOnline && (
          <View style={styles.onlineBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Online</Text>
          </View>
        )}
      </View>

      {/* Informações do Friend */}
      <View style={styles.content}>
        {/* Nome e localização */}
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>
            {friend.name}, {friend.age}
          </Text>
          <Text style={styles.location} numberOfLines={1}>
            {friend.location?.city || friend.location?.neighborhood || 'Localização não informada'}
          </Text>
        </View>

        {/* Avaliação */}
        <View style={styles.ratingContainer}>
          <View style={styles.stars}>
            {renderStars(friend.rating)}
          </View>
          <Text style={styles.ratingText}>
            {friend.rating.toFixed(1)} ({friend.reviewsCount})
          </Text>
        </View>

        {/* Interesses principais */}
        {friend.interests && friend.interests.length > 0 && (
          <View style={styles.interestsContainer}>
            {friend.interests.slice(0, 2).map((interest, index) => (
              <View key={index} style={styles.interestTag}>
                <Text style={styles.interestText}>{interest}</Text>
              </View>
            ))}
            {friend.interests.length > 2 && (
              <Text style={styles.moreInterests}>
                +{friend.interests.length - 2}
              </Text>
            )}
          </View>
        )}

        {/* Preço */}
        <View style={styles.priceContainer}>
          <Text style={styles.price}>
            R$ {friend.pricePerHour.toFixed(0)}
          </Text>
          <Text style={styles.priceUnit}>/hora</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    marginBottom: Spacing.md,
    ...Elevations[2],
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: cardWidth * 0.8, // Aspect ratio similar to Airbnb
  },
  image: {
    width: '100%',
    height: '100%',
  },
  verifiedBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.pill,
    padding: 4,
    ...Elevations[1],
  },
  favoriteButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 32,
    height: 32,
    borderRadius: BorderRadius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    ...Elevations[1],
  },
  onlineBadge: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.pill,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    ...Elevations[1],
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success.main,
    marginRight: 4,
  },
  onlineText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    fontSize: 10,
  },
  content: {
    padding: Spacing.sm,
  },
  header: {
    marginBottom: Spacing.xs,
  },
  name: {
    ...Typography.styles.body1,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.text.primary,
  },
  location: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  stars: {
    flexDirection: 'row',
    marginRight: Spacing.xs,
  },
  ratingText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  interestsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
    flexWrap: 'wrap',
  },
  interestTag: {
    backgroundColor: Colors.primary.light + '20',
    borderRadius: BorderRadius.xs,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 4,
    marginBottom: 2,
  },
  interestText: {
    ...Typography.styles.caption,
    color: Colors.primary.dark,
    fontSize: 10,
  },
  moreInterests: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    fontSize: 10,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    alignSelf: 'flex-end',
  },
  price: {
    ...Typography.styles.body1,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text.primary,
  },
  priceUnit: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginLeft: 2,
  },
});

export default FriendCard;
