import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// Importações dos novos componentes
import SearchBar from '../components/SearchBar';
import CategoryCarousel from '../components/CategoryCarousel';
import FriendCard from '../components/FriendCardNew';
import { FriendCardSkeleton } from '../components/SkeletonLoader';

// Constantes e dados
import { Colors, Elevations } from '../constants/Colors';
import { Layout, Spacing, BorderRadius, Typography } from '../constants/Layout';
import { mockFriends } from '../data/mockFriendsData';
import { useAuth } from '../contexts/AuthContext';

const { width } = Layout.window;

const DashboardScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Simulação de carregamento dos dados
  useEffect(() => {
    loadFriends();
  }, []);

  const loadFriends = async () => {
    try {
      setLoading(true);
      // Simular delay de carregamento
      await new Promise(resolve => setTimeout(resolve, 1500));
      setFriends(mockFriends);
    } catch (error) {
      console.error('Erro ao carregar Friends:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadFriends();
    setRefreshing(false);
  };

  const handleSearch = (searchData) => {
    console.log('Busca:', searchData);
    // Implementar lógica de busca
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    // Implementar filtro por categoria
  };

  const handleFriendPress = (friend) => {
    navigation.navigate('FriendProfile', { friend });
  };

  const handleFavoritePress = (friendId, isFavorited) => {
    // Atualizar estado de favorito
    setFriends(prevFriends =>
      prevFriends.map(friend =>
        friend.id === friendId
          ? { ...friend, isFavorited }
          : friend
      )
    );
  };

  const filterFriends = () => {
    let filtered = friends;

    // Filtrar por categoria
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(friend =>
        friend.interests.some(interest =>
          interest.toLowerCase().includes(selectedCategory.toLowerCase())
        )
      );
    }

    // Filtrar por busca
    if (searchQuery) {
      filtered = filtered.filter(friend =>
        friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        friend.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const renderFriendCard = ({ item, index }) => (
    <View style={[
      styles.cardContainer,
      index % 2 === 0 ? styles.cardLeft : styles.cardRight
    ]}>
      <FriendCard
        friend={item}
        onPress={handleFriendPress}
        onFavorite={handleFavoritePress}
      />
    </View>
  );

  const renderSkeletonCard = ({ index }) => (
    <View style={[
      styles.cardContainer,
      index % 2 === 0 ? styles.cardLeft : styles.cardRight
    ]}>
      <FriendCardSkeleton />
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      {/* Header superior */}
      <View style={styles.topHeader}>
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>Olá, {user?.name?.split(' ')[0] || 'Usuário'}!</Text>
          <Text style={styles.subGreeting}>Vamos encontrar novos amigos?</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-circle-outline" size={32} color={Colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Barra de busca */}
      <SearchBar onSearch={handleSearch} style={styles.searchBar} />

      {/* Carrossel de categorias */}
      <CategoryCarousel
        onCategorySelect={handleCategorySelect}
        selectedCategory={selectedCategory}
        style={styles.categories}
      />

      {/* Seção de destaque */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Friends em Destaque</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllButton}>Ver todos</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="people-outline" size={64} color={Colors.text.tertiary} />
      <Text style={styles.emptyTitle}>Nenhum Friend encontrado</Text>
      <Text style={styles.emptySubtitle}>
        Tente ajustar seus filtros ou buscar por uma área diferente
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background.primary} />
      
      {loading ? (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {renderHeader()}
          <View style={styles.friendsGrid}>
            <FlatList
              data={Array.from({ length: 6 })}
              renderItem={renderSkeletonCard}
              numColumns={2}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.gridContainer}
            />
          </View>
        </ScrollView>
      ) : (
        <FlatList
          data={filterFriends()}
          renderItem={renderFriendCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={renderEmptyState}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={styles.flatListContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    backgroundColor: Colors.background.primary,
    paddingBottom: Spacing.md,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    ...Typography.styles.h2,
    color: Colors.text.primary,
  },
  subGreeting: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  profileButton: {
    padding: Spacing.xs,
  },
  searchBar: {
    marginHorizontal: 0,
  },
  categories: {
    marginTop: Spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.styles.h3,
    color: Colors.text.primary,
  },
  seeAllButton: {
    ...Typography.styles.label,
    color: Colors.primary.main,
  },
  flatListContent: {
    paddingBottom: Spacing.xl,
  },
  friendsGrid: {
    flex: 1,
  },
  gridContainer: {
    paddingHorizontal: Spacing.md,
  },
  cardContainer: {
    flex: 1,
    paddingHorizontal: Spacing.xs,
  },
  cardLeft: {
    paddingRight: Spacing.xs,
  },
  cardRight: {
    paddingLeft: Spacing.xs,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
  },
  emptyTitle: {
    ...Typography.styles.h3,
    color: Colors.text.primary,
    textAlign: 'center',
    marginTop: Spacing.md,
  },
  emptySubtitle: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Spacing.sm,
    lineHeight: 22,
  },
});

export default DashboardScreen;
