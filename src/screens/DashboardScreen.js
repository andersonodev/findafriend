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

import { Colors, Typography, Spacing, BorderRadius, Elevations } from '../constants/Design';
import { mockFriendsData } from '../data/mockData';
import SearchBar from '../components/SearchBar';
import CategoryCarousel from '../components/CategoryCarousel';
import FriendCard from '../components/FriendCard';
import { FriendCardSkeleton, ListSkeleton } from '../components/SkeletonLoader';
import LoadingOverlay from '../components/LoadingOverlay';

export default function DashboardScreen({ navigation }) {
  const [friends, setFriends] = useState([]);
  const [filteredFriends, setFilteredFriends] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [favorites, setFavorites] = useState(new Set());

  // Simulação de carregamento inicial
  useEffect(() => {
    loadFriends();
  }, []);

  // Filtrar friends com base na categoria e busca
  useEffect(() => {
    filterFriends();
  }, [friends, selectedCategory, searchQuery]);

  const loadFriends = async () => {
    try {
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 1500));
      setFriends(mockFriendsData);
      setIsLoading(false);
    } catch (error) {
      console.error('Erro ao carregar friends:', error);
      Alert.alert('Erro', 'Não foi possível carregar os Friends. Tente novamente.');
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setIsRefreshing(true);
    await loadFriends();
    setIsRefreshing(false);
  };

  const filterFriends = () => {
    let filtered = [...friends];

    // Filtrar por categoria
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(friend =>
        friend.interests.some(interest =>
          getCategoryInterests(selectedCategory).includes(interest.toLowerCase())
        )
      );
    }

    // Filtrar por busca
    const searchString = String(searchQuery || '').trim();
    if (searchString) {
      const query = searchString.toLowerCase();
      filtered = filtered.filter(friend =>
        friend.name.toLowerCase().includes(query) ||
        friend.location.city.toLowerCase().includes(query) ||
        friend.location.neighborhood.toLowerCase().includes(query) ||
        friend.interests.some(interest => interest.toLowerCase().includes(query)) ||
        friend.bio.toLowerCase().includes(query)
      );
    }

    setFilteredFriends(filtered);
  };

  const getCategoryInterests = (category) => {
    const categoryMap = {
      music: ['música', 'música afro'],
      adventure: ['aventura', 'trilhas', 'surf', 'esportes'],
      coffee: ['café', 'conversas'],
      pets: ['pet-friendly'],
      arts: ['arte', 'artesanato', 'fotografia'],
      sports: ['esportes', 'fitness'],
      food: ['gastronomia', 'culinária'],
      movies: ['cinema'],
      books: ['história', 'leitura'],
      games: ['jogos', 'tecnologia'],
      travel: ['viagens', 'cultura'],
      wellness: ['bem-estar', 'dança'],
      tech: ['tecnologia', 'política'],
    };
    return categoryMap[category] || [];
  };

  const handleFriendPress = (friend) => {
    navigation.navigate('FriendProfile', { friend });
  };

  const handleFavoriteToggle = (friendId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(friendId)) {
      newFavorites.delete(friendId);
    } else {
      newFavorites.add(friendId);
    }
    setFavorites(newFavorites);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <Text style={styles.greeting}>Olá! 👋</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity 
            style={styles.mapButton} 
            onPress={() => navigation.navigate('ExploreMap')}
          >
            <Ionicons name="map" size={20} color={Colors.text.white} />
            <Text style={styles.mapButtonText}>Mapa</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={24} color={Colors.text.primary} />
            <View style={styles.notificationBadge}>
              <Text style={styles.notificationText}>3</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton} onPress={() => navigation.navigate('Profile')}>
            <Ionicons name="person-circle-outline" size={28} color={Colors.text.primary} />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.subtitle}>Encontre companhia para suas aventuras</Text>
    </View>
  );

  const renderFeaturedSection = () => {
    const featuredFriends = friends.filter(friend => friend.rating >= 4.8).slice(0, 3);
    
    if (featuredFriends.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⭐ Friends em Destaque</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {featuredFriends.map((friend) => (
            <FriendCard
              key={friend.id}
              friend={friend}
              onPress={() => handleFriendPress(friend)}
              onFavorite={() => handleFavoriteToggle(friend.id)}
              isFavorited={favorites.has(friend.id)}
              style={styles.featuredCard}
            />
          ))}
        </ScrollView>
      </View>
    );
  };

  const renderNearbySection = () => {
    const nearbyFriends = friends.filter(friend => friend.location.distance <= 3).slice(0, 4);
    
    if (nearbyFriends.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📍 Próximos a Você</Text>
        <View style={styles.gridContainer}>
          {nearbyFriends.map((friend) => (
            <FriendCard
              key={friend.id}
              friend={friend}
              onPress={() => handleFriendPress(friend)}
              onFavorite={() => handleFavoriteToggle(friend.id)}
              isFavorited={favorites.has(friend.id)}
              style={styles.gridCard}
            />
          ))}
        </View>
      </View>
    );
  };

  const renderAllFriendsSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        {selectedCategory === 'all' ? 'Todos os Friends' : 'Resultados da Busca'}
        <Text style={styles.resultCount}> ({filteredFriends.length})</Text>
      </Text>
      
      {filteredFriends.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="search" size={48} color={Colors.text.tertiary} />
          <Text style={styles.emptyTitle}>Nenhum Friend encontrado</Text>
          <Text style={styles.emptySubtitle}>
            Tente ajustar seus filtros ou busca
          </Text>
        </View>
      ) : (
        <View style={styles.gridContainer}>
          {filteredFriends.map((friend) => (
            <FriendCard
              key={friend.id}
              friend={friend}
              onPress={() => handleFriendPress(friend)}
              onFavorite={() => handleFavoriteToggle(friend.id)}
              isFavorited={favorites.has(friend.id)}
              style={styles.gridCard}
            />
          ))}
        </View>
      )}
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background.primary} />
        {renderHeader()}
        <ScrollView style={styles.content}>
          <SearchBar onSearch={() => {}} style={styles.searchBar} />
          <CategoryCarousel 
            onCategorySelect={() => {}} 
            selectedCategory="all"
            style={styles.categories}
          />
          <ListSkeleton itemCount={6} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background.primary} />
      
      {renderHeader()}
      
      <ScrollView 
        style={styles.content}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={true}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
            colors={[Colors.primary.main]}
            tintColor={Colors.primary.main}
          />
        }
      >
        <SearchBar 
          onSearch={handleSearch} 
          style={styles.searchBar}
        />
        
        <CategoryCarousel 
          onCategorySelect={handleCategorySelect}
          selectedCategory={selectedCategory}
          style={styles.categories}
        />
        
        {String(searchQuery || '').trim() === '' && selectedCategory === 'all' && (
          <>
            {renderFeaturedSection()}
            {renderNearbySection()}
          </>
        )}
        
        {renderAllFriendsSection()}
      </ScrollView>
      
      <LoadingOverlay visible={isRefreshing} message="Atualizando..." />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    backgroundColor: Colors.background.primary,
    paddingTop: Spacing.sm,
    paddingHorizontal: Spacing.screen,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  greeting: {
    ...Typography.styles.h2,
    color: Colors.text.primary,
  },
  subtitle: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary.main,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
  },
  mapButtonText: {
    ...Typography.styles.body2,
    color: Colors.text.white,
    fontWeight: Typography.fontWeight.medium,
  },
  iconButton: {
    position: 'relative',
    padding: Spacing.xs,
  },
  notificationBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: Colors.error.main,
    borderRadius: BorderRadius.circle,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationText: {
    color: Colors.text.inverse,
    fontSize: 10,
    fontWeight: Typography.fontWeight.bold,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: Spacing.xxl,
  },
  searchBar: {
    marginHorizontal: Spacing.screen,
    marginTop: Spacing.md,
  },
  categories: {
    marginTop: Spacing.md,
  },
  section: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.styles.h3,
    color: Colors.text.primary,
    marginHorizontal: Spacing.screen,
    marginBottom: Spacing.md,
  },
  resultCount: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    fontWeight: Typography.fontWeight.regular,
  },
  horizontalScroll: {
    paddingLeft: Spacing.screen,
    paddingRight: Spacing.md,
  },
  featuredCard: {
    marginRight: Spacing.md,
    width: 280,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.screen,
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  gridCard: {
    flex: 1,
    minWidth: '45%',
    maxWidth: '48%',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.screen,
  },
  emptyTitle: {
    ...Typography.styles.h4,
    color: Colors.text.secondary,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
  },
  emptySubtitle: {
    ...Typography.styles.body2,
    color: Colors.text.tertiary,
    textAlign: 'center',
  },
});
