import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Colors, Spacing, BorderRadius } from '../constants/Design';

const SkeletonLoader = ({ 
  width = '100%', 
  height = 20, 
  borderRadius = BorderRadius.sm,
  style,
  animationDuration = 1000,
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: animationDuration,
          useNativeDriver: false,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: animationDuration,
          useNativeDriver: false,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, [animatedValue, animationDuration]);

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.neutral[200], Colors.neutral[100]],
  });

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor,
        },
        style,
      ]}
    />
  );
};

// Componente para skeleton de Friend Card
export const FriendCardSkeleton = ({ style }) => (
  <View style={[styles.friendCardSkeleton, style]}>
    <SkeletonLoader
      width="100%"
      height={200}
      borderRadius={BorderRadius.md}
      style={styles.imageSkeleton}
    />
    <View style={styles.friendCardContent}>
      <SkeletonLoader
        width="80%"
        height={16}
        style={styles.nameSkeleton}
      />
      <SkeletonLoader
        width="60%"
        height={14}
        style={styles.locationSkeleton}
      />
      <View style={styles.ratingContainer}>
        <SkeletonLoader width={60} height={14} />
        <SkeletonLoader width={40} height={14} />
      </View>
      <SkeletonLoader
        width="50%"
        height={16}
        style={styles.priceSkeleton}
      />
    </View>
  </View>
);

// Componente para skeleton de lista
export const ListSkeleton = ({ itemCount = 6, renderItem = FriendCardSkeleton }) => (
  <View style={styles.listContainer}>
    {Array.from({ length: itemCount }).map((_, index) => (
      <View key={index} style={styles.listItem}>
        {renderItem({ style: styles.skeletonItem })}
      </View>
    ))}
  </View>
);

// Componente para skeleton de perfil
export const ProfileSkeleton = () => (
  <View style={styles.profileSkeleton}>
    {/* Header */}
    <SkeletonLoader
      width="100%"
      height={300}
      borderRadius={0}
      style={styles.profileImage}
    />
    
    {/* Content */}
    <View style={styles.profileContent}>
      <SkeletonLoader width="70%" height={24} style={styles.profileName} />
      <SkeletonLoader width="50%" height={16} style={styles.profileLocation} />
      
      <View style={styles.profileStats}>
        <SkeletonLoader width={80} height={16} />
        <SkeletonLoader width={60} height={16} />
        <SkeletonLoader width={70} height={16} />
      </View>
      
      {/* Bio */}
      <View style={styles.bioContainer}>
        <SkeletonLoader width="100%" height={16} />
        <SkeletonLoader width="90%" height={16} />
        <SkeletonLoader width="75%" height={16} />
      </View>
      
      {/* Interests */}
      <View style={styles.interestsContainer}>
        <SkeletonLoader width={60} height={24} borderRadius={BorderRadius.pill} />
        <SkeletonLoader width={80} height={24} borderRadius={BorderRadius.pill} />
        <SkeletonLoader width={70} height={24} borderRadius={BorderRadius.pill} />
      </View>
    </View>
  </View>
);

const styles = StyleSheet.create({
  friendCardSkeleton: {
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  imageSkeleton: {
    marginBottom: Spacing.sm,
  },
  friendCardContent: {
    padding: Spacing.sm,
  },
  nameSkeleton: {
    marginBottom: Spacing.xs,
  },
  locationSkeleton: {
    marginBottom: Spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xs,
  },
  priceSkeleton: {
    alignSelf: 'flex-end',
  },
  
  listContainer: {
    padding: Spacing.md,
  },
  listItem: {
    marginBottom: Spacing.md,
  },
  skeletonItem: {
    width: '100%',
  },
  
  profileSkeleton: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  profileImage: {
    marginBottom: Spacing.md,
  },
  profileContent: {
    padding: Spacing.md,
  },
  profileName: {
    marginBottom: Spacing.sm,
  },
  profileLocation: {
    marginBottom: Spacing.md,
  },
  profileStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.lg,
  },
  bioContainer: {
    marginBottom: Spacing.lg,
    gap: Spacing.xs,
  },
  interestsContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
});

export default SkeletonLoader;
