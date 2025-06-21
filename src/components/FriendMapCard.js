import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;

const FriendMapCard = ({ friend, onPress, style }) => {
  const formatDistance = (distance) => {
    if (distance < 1) {
      return `${Math.round(distance * 1000)}m`;
    }
    return `${distance.toFixed(1)}km`;
  };

  const getServiceIcon = (serviceType) => {
    const iconMap = {
      'COMPANIONSHIP': 'people',
      'ENTERTAINMENT': 'musical-notes',
      'ACTIVITIES': 'fitness',
      'CONVERSATION': 'chatbubble',
      'GUIDANCE': 'compass',
    };
    return iconMap[serviceType] || 'star';
  };

  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.card}>
        {/* Imagem do Friend */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: friend.profilePicture }}
            style={styles.image}
            resizeMode="cover"
          />
          
          {/* Overlay com informações */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.imageOverlay}
          >
            <View style={styles.imageOverlayContent}>
              {/* Status online */}
              {friend.isOnline && (
                <View style={styles.onlineIndicator}>
                  <View style={styles.onlineDot} />
                  <Text style={styles.onlineText}>Online</Text>
                </View>
              )}
              
              {/* Avaliação */}
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={14} color={Colors.accent.yellow} />
                <Text style={styles.ratingText}>{friend.rating}</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Badge de verificação */}
          {friend.isVerified && (
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" size={20} color={Colors.success.main} />
            </View>
          )}
        </View>

        {/* Informações do Friend */}
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.name} numberOfLines={1}>
              {friend.name}
            </Text>
            <Text style={styles.age}>
              {friend.age} anos
            </Text>
          </View>

          <Text style={styles.location} numberOfLines={1}>
            📍 {friend.location?.city}, {friend.location?.state}
          </Text>

          {/* Serviços oferecidos */}
          <View style={styles.servicesContainer}>
            {friend.services?.slice(0, 3).map((service, index) => (
              <View key={index} style={styles.serviceChip}>
                <Ionicons
                  name={getServiceIcon(service.type || service)}
                  size={12}
                  color={Colors.primary.main}
                />
                <Text style={styles.serviceText}>
                  {service.name || service}
                </Text>
              </View>
            ))}
          </View>

          {/* Interesses */}
          <View style={styles.interestsContainer}>
            {friend.interests?.slice(0, 3).map((interest, index) => (
              <View key={index} style={styles.interestTag}>
                <Text style={styles.interestText}>{interest}</Text>
              </View>
            ))}
          </View>

          {/* Footer com preço e distância */}
          <View style={styles.footer}>
            <View style={styles.priceContainer}>
              <Text style={styles.priceLabel}>A partir de</Text>
              <Text style={styles.price}>R${friend.pricePerHour}/hora</Text>
            </View>
            
            {friend.distance !== undefined && (
              <View style={styles.distanceContainer}>
                <Ionicons name="location-outline" size={14} color={Colors.text.secondary} />
                <Text style={styles.distance}>
                  {formatDistance(friend.distance)}
                </Text>
              </View>
            )}
          </View>

          {/* Botão de ação */}
          <TouchableOpacity style={styles.actionButton} onPress={onPress}>
            <Text style={styles.actionButtonText}>Ver Perfil</Text>
            <Ionicons name="arrow-forward" size={16} color={Colors.text.white} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    marginHorizontal: 10,
  },
  card: {
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: Colors.shadow.color,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  imageContainer: {
    height: 180,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  imageOverlayContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  onlineIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.success.main,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.text.white,
    marginRight: 4,
  },
  onlineText: {
    ...Typography.styles.caption,
    color: Colors.text.white,
    fontSize: 10,
    fontWeight: Typography.fontWeight.bold,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  ratingText: {
    ...Typography.styles.caption,
    color: Colors.text.white,
    fontSize: 12,
    fontWeight: Typography.fontWeight.bold,
    marginLeft: 4,
  },
  verifiedBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.background.primary,
    borderRadius: 15,
    padding: 2,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  name: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    flex: 1,
  },
  age: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  location: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginBottom: Spacing.sm,
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.sm,
    gap: 6,
  },
  serviceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary.light,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  serviceText: {
    ...Typography.styles.caption,
    color: Colors.primary.main,
    fontSize: 10,
    marginLeft: 4,
    fontWeight: Typography.fontWeight.medium,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.md,
    gap: 6,
  },
  interestTag: {
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  interestText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    fontSize: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  priceContainer: {
    flex: 1,
  },
  priceLabel: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    fontSize: 10,
  },
  price: {
    ...Typography.styles.body1,
    color: Colors.primary.main,
    fontWeight: Typography.fontWeight.bold,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distance: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginLeft: 4,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary.main,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: Spacing.xs,
  },
  actionButtonText: {
    ...Typography.styles.body2,
    color: Colors.text.white,
    fontWeight: Typography.fontWeight.medium,
  },
});

export default FriendMapCard;
