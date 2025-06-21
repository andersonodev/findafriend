import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  RefreshControl,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography, Spacing, BorderRadius, Elevations } from '../constants/Design';
import { mockFriendsData } from '../data/mockData';
import SearchBar from '../components/SearchBar';
import CategoryCarousel from '../components/CategoryCarousel';
import FriendCard from '../components/FriendCard';
import { FriendCardSkeleton, ListSkeleton } from '../components/SkeletonLoader';
import LoadingOverlay from '../components/LoadingOverlay';
import LocationSearchBar from '../components/LocationSearchBar';
import GoogleMapsService from '../services/GoogleMapsService';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useAuth } from '../contexts/AuthContext';
import { mockFriendsData } from '../data/mockFriendsData';
import FriendCard from '../components/FriendCard';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [friends, setFriends] = useState(mockFriendsData);
  const [filteredFriends, setFilteredFriends] = useState(mockFriendsData);
  const [refreshing, setRefreshing] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [userLocation, setUserLocation] = useState(null);

  // Simulação de localização para "Amigos Próximos"
  const mockUserLocation = { city: 'São Paulo', state: 'SP' };

  useEffect(() => {
    filterFriends();
  }, [searchQuery, activeFilter, friends, userLocation]);

  const filterFriends = () => {
    let filtered = [...friends];

    // Filtrar por busca
    if (String(searchQuery || '').trim()) {
      filtered = filtered.filter(friend =>
        friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        friend.interests.some(interest =>
          interest.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        friend.bio.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filtrar por categoria
    switch (activeFilter) {
      case 'featured':
        filtered = filtered.filter(friend => friend.rating >= 4.8);
        break;
      case 'new':
        // Simular "novos" friends baseado no ID (quanto maior, mais novo)
        filtered = filtered.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
      case 'nearby':
        filtered = filtered.filter(friend => 
          friend.location.includes(mockUserLocation.city) || 
          friend.location.includes(mockUserLocation.state)
        );
        break;
      case 'online':
        filtered = filtered.filter(friend => friend.isOnline);
        break;
      default:
        // 'all' - não filtrar
        break;
    }

    setFilteredFriends(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    
    // Simular refresh
    setTimeout(() => {
      // Aqui você faria uma nova requisição para a API
      setFriends([...mockFriendsData]);
      setRefreshing(false);
    }, 1500);
  };

  const handleFriendPress = (friend) => {
    navigation.navigate('FriendProfile', { friend });
  };

  const handleLocationSelect = (location) => {
    setUserLocation(location);
    setSearchQuery(''); // Limpar busca por nome/interesse ao buscar por localização
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const filters = [
    { key: 'all', label: 'Todos', icon: 'grid-outline' },
    { key: 'featured', label: 'Destaque', icon: 'star-outline' },
    { key: 'new', label: 'Novos', icon: 'sparkles-outline' },
    { key: 'nearby', label: 'Próximos', icon: 'location-outline' },
    { key: 'online', label: 'Online', icon: 'radio-outline' },
  ];

  const renderFilter = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        activeFilter === item.key && styles.activeFilterButton
      ]}
      onPress={() => setActiveFilter(item.key)}
    >
      <Ionicons
        name={item.icon}
        size={16}
        color={activeFilter === item.key ? '#FFF' : '#666'}
      />
      <Text style={[
        styles.filterText,
        activeFilter === item.key && styles.activeFilterText
      ]}>
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  const renderFriend = ({ item, index }) => (
    <FriendCard
      friend={item}
      onPress={handleFriendPress}
      style={{ marginBottom: index === filteredFriends.length - 1 ? 100 : 0 }}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <LinearGradient
        colors={['#FF6B8A', '#4ECDC4']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>
                {getGreeting()}, {user?.name?.split(' ')[0] || 'Usuário'}! 👋
              </Text>
              <Text style={styles.headerSubtitle}>
                Encontre seu amigo perfeito
              </Text>
            </View>
            
            <View style={styles.headerIcons}>
              <TouchableOpacity 
                style={styles.headerIcon}
                onPress={() => navigation.navigate('Notifications')}
              >
                <Ionicons name="notifications-outline" size={24} color="#FFF" />
                <View style={styles.notificationBadge}>
                  <Text style={styles.notificationBadgeText}>3</Text>
                </View>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.headerIcon}
                onPress={() => navigation.navigate('Profile')}
              >
                <Ionicons name="person-outline" size={24} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Barra de busca com localização */}
          <View style={styles.searchContainer}>
            <LocationSearchBar
              placeholder="Buscar por localização..."
              onLocationSelect={handleLocationSelect}
              style={styles.locationSearch}
              showCurrentLocation={true}
            />
          </View>

          {/* Barra de busca tradicional */}
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={20} color="#999" />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar por nome, interesse..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            <TouchableOpacity 
              style={styles.filterIconButton}
              onPress={() => navigation.navigate('ExploreMap')}
            >
              <Ionicons name="map-outline" size={20} color="#FF6B8A" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>

      {/* Filtros */}
      <View style={styles.filtersContainer}>
        <FlatList
          data={filters}
          renderItem={renderFilter}
          keyExtractor={(item) => item.key}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersList}
        />
      </View>

      {/* Lista de amigos */}
      <FlatList
        data={filteredFriends}
        renderItem={renderFriend}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#FF6B8A']}
            tintColor="#FF6B8A"
          />
        }
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={60} color="#CCC" />
            <Text style={styles.emptyTitle}>Nenhum amigo encontrado</Text>
            <Text style={styles.emptySubtitle}>
              Tente ajustar sua busca ou filtros
            </Text>
          </View>
        )}
        contentContainerStyle={
          filteredFriends.length === 0 ? styles.emptyContent : null
        }
      />

      {/* Botão flutuante para chat */}
      <TouchableOpacity
        style={styles.chatFab}
        onPress={() => navigation.navigate('ChatList')}
      >
        <LinearGradient
          colors={['#FF6B8A', '#4ECDC4']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fabGradient}
        >
          <Ionicons name="chatbubbles-outline" size={24} color="#FFF" />
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingBottom: 20,
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#FFF',
    opacity: 0.9,
  },
  headerIcons: {
    flexDirection: 'row',
  },
  headerIcon: {
    position: 'relative',
    marginLeft: 16,
    padding: 4,
  },
  notificationBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#FF4757',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    fontSize: 10,
    color: '#FFF',
    fontWeight: 'bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 50,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
    color: '#333',
  },
  filterIconButton: {
    padding: 4,
  },
  filtersContainer: {
    backgroundColor: '#FFF',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  filtersList: {
    paddingHorizontal: 16,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  activeFilterButton: {
    backgroundColor: '#FF6B8A',
    borderColor: '#FF6B8A',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#FFF',
  },
  emptyContent: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    marginTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  chatFab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DashboardScreen;
