import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const FriendsMapViewWeb = ({ friends = [], initialRegion, style }) => {
  // Monta a URL do Google Maps centralizada na região inicial
  const { latitude, longitude } = initialRegion || { latitude: -23.5505, longitude: -46.6333 };
  const mapUrl = `https://maps.google.com/maps?q=${latitude},${longitude}&z=13&output=embed`;

  return (
    <View style={[styles.container, style]}>
      <iframe
        title="Mapa"
        src={mapUrl}
        width="100%"
        height="400"
        style={styles.iframe}
        loading="lazy"
      />
      <View style={styles.friendsList}>
        <Text style={styles.title}>Amigos nesta área:</Text>
        {friends.map(friend => (
          <Text key={friend.id} style={styles.friendItem}>
            {friend.name} - R${friend.pricePerHour}/h
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    width: '100%',
  },
  iframe: {
    border: 0,
    borderRadius: 8,
    marginBottom: 16,
  },
  friendsList: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 12,
    borderRadius: 8,
    marginTop: -60,
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8,
    fontSize: 16,
  },
  friendItem: {
    fontSize: 14,
    marginBottom: 4,
  },
});

export default FriendsMapViewWeb; 