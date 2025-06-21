import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { mockReviews } from '../data/mockFriendsData';
import { ServiceTypes } from '../types';
import Button from '../components/Button';

const { width } = Dimensions.get('window');

const FriendProfileScreen = ({ navigation, route }) => {
  const { friend } = route.params || {};
  
  // Proteção contra dados indefinidos
  if (!friend) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Erro: Dados do usuário não encontrados</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [showAllReviews, setShowAllReviews] = useState(false);

  // Garantir que os dados necessários existam
  const safeGallery = friend.gallery || [friend.profilePicture] || ['https://via.placeholder.com/400x300'];
  const safeServices = friend.services || [];
  const safeInterests = friend.interests || [];
  
  const friendReviews = mockReviews[friend.id] || [];

  const serviceLabels = {
    [ServiceTypes.COMPANIONSHIP]: 'Companhia',
    [ServiceTypes.ENTERTAINMENT]: 'Entretenimento',
    [ServiceTypes.CONVERSATION]: 'Conversação',
    [ServiceTypes.ACTIVITIES]: 'Atividades',
    [ServiceTypes.EMOTIONAL_SUPPORT]: 'Suporte Emocional',
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Ionicons key={i} name="star" size={16} color="#FFD700" />
      );
    }
    
    if (hasHalfStar) {
      stars.push(
        <Ionicons key="half" name="star-half" size={16} color="#FFD700" />
      );
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Ionicons key={`empty-${i}`} name="star-outline" size={16} color="#DDD" />
      );
    }
    
    return stars;
  };

  const formatPrice = (price) => {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  };

  const getAvailabilityText = () => {
    if (!friend.availability) {
      return 'Disponibilidade não informada';
    }
    
    const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long' }).toLowerCase();
    
    const dayMapping = {
      'segunda-feira': 'monday',
      'terça-feira': 'tuesday',
      'quarta-feira': 'wednesday',
      'quinta-feira': 'thursday',
      'sexta-feira': 'friday',
      'sábado': 'saturday',
      'domingo': 'sunday'
    };

    const dayKey = dayMapping[today];
    const availability = friend.availability[dayKey];
    
    if (!availability || !Array.isArray(availability) || availability.length === 0) {
      return 'Indisponível hoje';
    }
    
    return `Disponível hoje: ${availability.join(', ')}`;
  };

  const handleBooking = () => {
    navigation.navigate('Booking', { friend });
  };

  const handleMessage = () => {
    navigation.navigate('Chat', { friend });
  };

  const handleReport = () => {
    Alert.alert(
      'Denunciar usuário',
      'Tem certeza que deseja denunciar este usuário?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Denunciar', style: 'destructive' }
      ]
    );
  };

  const renderPhoto = ({ item, index }) => (
    <Image
      source={{ uri: item }}
      style={styles.photo}
      resizeMode="cover"
    />
  );

  const renderReview = ({ item }) => (
    <View style={styles.reviewCard}>
      <View style={styles.reviewHeader}>
        <Image
          source={{ uri: item.userAvatar }}
          style={styles.reviewerAvatar}
        />
        <View style={styles.reviewerInfo}>
          <Text style={styles.reviewerName}>{item.userName}</Text>
          <View style={styles.reviewRating}>
            {renderStars(item.rating)}
          </View>
        </View>
        <Text style={styles.reviewDate}>
          {new Date(item.date).toLocaleDateString('pt-BR')}
        </Text>
      </View>
      <Text style={styles.reviewText}>{item.comment}</Text>
    </View>
  );

  const displayedReviews = showAllReviews ? friendReviews : friendReviews.slice(0, 2);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header com fotos */}
        <View style={styles.photoSection}>
          <FlatList
            data={safeGallery}
            renderItem={renderPhoto}
            keyExtractor={(item, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const index = Math.round(event.nativeEvent.contentOffset.x / width);
              setActivePhotoIndex(index);
            }}
          />
          
          {/* Indicadores de foto */}
          <View style={styles.photoIndicators}>
            {safeGallery.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.photoIndicator,
                  index === activePhotoIndex && styles.activePhotoIndicator
                ]}
              />
            ))}
          </View>

          {/* Botões do header */}
          <View style={styles.headerButtons}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>
            
            <TouchableOpacity
              style={styles.reportButton}
              onPress={handleReport}
            >
              <Ionicons name="flag-outline" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Informações principais */}
        <View style={styles.infoSection}>
          <View style={styles.mainInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{friend.name}, {friend.age}</Text>
              {friend.isVerified && (
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark" size={16} color="#FFF" />
                </View>
              )}
              {friend.isOnline && <View style={styles.onlineIndicator} />}
            </View>
            
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={16} color="#666" />
              <Text style={styles.location}>
                {typeof friend.location === 'string' 
                  ? friend.location 
                  : `${friend.location.neighborhood}, ${friend.location.city}`
                }
              </Text>
            </View>

            <View style={styles.ratingRow}>
              <View style={styles.stars}>
                {renderStars(friend.rating)}
              </View>
              <Text style={styles.ratingText}>
                {friend.rating} • {friend.reviewsCount} avaliações
              </Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.price}>{formatPrice(friend.pricePerHour)}/hora</Text>
              {friend.minBookingHours && (
                <Text style={styles.minBooking}>
                  Mínimo: {friend.minBookingHours}h
                </Text>
              )}
            </View>
          </View>

          {/* Status de disponibilidade */}
          <View style={styles.availabilityCard}>
            <Ionicons 
              name={friend.isOnline ? "radio" : "time-outline"} 
              size={20} 
              color={friend.isOnline ? "#4CAF50" : "#FF9800"} 
            />
            <Text style={[
              styles.availabilityText,
              { color: friend.isOnline ? "#4CAF50" : "#FF9800" }
            ]}>
              {friend.isOnline ? "Online agora" : getAvailabilityText()}
            </Text>
          </View>

          {/* Bio */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sobre</Text>
            <Text style={styles.bio}>{friend.bio}</Text>
          </View>

          {/* Serviços */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Serviços Oferecidos</Text>
            <View style={styles.servicesContainer}>
              {safeServices.map((service, index) => (
                <View key={index} style={styles.serviceTag}>
                  <Text style={styles.serviceText}>
                    {typeof service === 'string' ? service : service.name}
                  </Text>
                  {typeof service === 'object' && service.price && (
                    <Text style={styles.servicePriceText}>
                      R$ {service.price}/h
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>

          {/* Interesses */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Interesses</Text>
            <View style={styles.interestsContainer}>
              {safeInterests.map((interest, index) => (
                <View key={index} style={styles.interestTag}>
                  <Text style={styles.interestText}>{interest}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Avaliações */}
          {friendReviews.length > 0 && (
            <View style={styles.section}>
              <View style={styles.reviewsHeader}>
                <Text style={styles.sectionTitle}>
                  Avaliações ({friendReviews.length})
                </Text>
                {friendReviews.length > 2 && (
                  <TouchableOpacity onPress={() => setShowAllReviews(!showAllReviews)}>
                    <Text style={styles.showAllText}>
                      {showAllReviews ? 'Ver menos' : 'Ver todas'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
              
              <FlatList
                data={displayedReviews}
                renderItem={renderReview}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
              />
            </View>
          )}
        </View>
      </ScrollView>

      {/* Botões fixos na parte inferior */}
      <View style={styles.bottomActions}>
        <TouchableOpacity
          style={styles.messageActionButton}
          onPress={handleMessage}
        >
          <Ionicons name="chatbubble-outline" size={20} color="#FF6B8A" />
          <Text style={styles.messageActionText}>Conversar</Text>
        </TouchableOpacity>
        
        <Button
          title={`Agendar com ${friend.name.split(' ')[0]}`}
          onPress={handleBooking}
          style={styles.bookActionButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollView: {
    flex: 1,
  },
  photoSection: {
    height: 300,
    position: 'relative',
  },
  photo: {
    width,
    height: 300,
  },
  photoIndicators: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  photoIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  activePhotoIndicator: {
    backgroundColor: '#FFF',
  },
  headerButtons: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  reportButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoSection: {
    flex: 1,
    padding: 20,
  },
  mainInfo: {
    marginBottom: 16,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 8,
  },
  verifiedBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FF6B8A',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  onlineIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  location: {
    fontSize: 16,
    color: '#666',
    marginLeft: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  stars: {
    flexDirection: 'row',
    marginRight: 8,
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B8A',
  },
  minBooking: {
    fontSize: 14,
    color: '#666',
  },
  availabilityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  availabilityText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  bio: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  serviceTag: {
    backgroundColor: '#E8F5E8',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  serviceText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  servicePriceText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '400',
    marginTop: 2,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  interestTag: {
    backgroundColor: '#F0F8FF',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#4ECDC4',
  },
  interestText: {
    fontSize: 14,
    color: '#4ECDC4',
    fontWeight: '500',
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  showAllText: {
    fontSize: 14,
    color: '#FF6B8A',
    fontWeight: '500',
  },
  reviewCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reviewerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  reviewerInfo: {
    flex: 1,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewDate: {
    fontSize: 12,
    color: '#999',
  },
  reviewText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  bottomActions: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#FFF',
  },
  messageActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FF6B8A',
    backgroundColor: '#FFF',
    marginRight: 12,
  },
  messageActionText: {
    fontSize: 16,
    color: '#FF6B8A',
    fontWeight: '600',
    marginLeft: 6,
  },
  bookActionButton: {
    flex: 2,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  backButtonText: {
    fontSize: 16,
    color: '#FF6B8A',
    fontWeight: '600',
  },
});

export default FriendProfileScreen;
