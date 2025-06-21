import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography, Spacing } from '../constants/Design';
import { mockBookings } from '../data/mockUserData';
import { BookingStatus } from '../types';
import BookingCard from '../components/BookingCard';

const BookingsScreen = ({ navigation }) => {
  const [bookings, setBookings] = useState(mockBookings);
  const [filteredBookings, setFilteredBookings] = useState(mockBookings);
  const [activeFilter, setActiveFilter] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const filters = [
    { key: 'all', label: 'Todos', count: bookings.length },
    { key: 'pending', label: 'Pendentes', count: bookings.filter(b => b.status === BookingStatus.PENDING).length },
    { key: 'confirmed', label: 'Confirmados', count: bookings.filter(b => b.status === BookingStatus.CONFIRMED).length },
    { key: 'completed', label: 'Concluídos', count: bookings.filter(b => b.status === BookingStatus.COMPLETED).length },
  ];

  useEffect(() => {
    filterBookings();
  }, [activeFilter, bookings]);

  const filterBookings = () => {
    let filtered = [...bookings];
    
    if (activeFilter !== 'all') {
      filtered = filtered.filter(booking => booking.status === activeFilter);
    }
    
    // Ordenar por data mais recente
    filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    setFilteredBookings(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simular atualização
    setTimeout(() => {
      setBookings([...mockBookings]);
      setRefreshing(false);
    }, 1500);
  };

  const handleBookingPress = (booking) => {
    navigation.navigate('BookingDetails', { booking });
  };

  const handleCancelBooking = (booking) => {
    Alert.alert(
      'Cancelar Agendamento',
      'Tem certeza que deseja cancelar este agendamento?',
      [
        { text: 'Não', style: 'cancel' },
        {
          text: 'Sim, cancelar',
          style: 'destructive',
          onPress: () => {
            const updatedBookings = bookings.map(b =>
              b.id === booking.id
                ? { ...b, status: BookingStatus.CANCELLED }
                : b
            );
            setBookings(updatedBookings);
          }
        }
      ]
    );
  };

  const handleViewDetails = (booking) => {
    navigation.navigate('BookingDetails', { booking });
  };

  const renderFilter = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.filterButton,
        activeFilter === item.key && styles.activeFilterButton
      ]}
      onPress={() => setActiveFilter(item.key)}
    >
      <Text style={[
        styles.filterText,
        activeFilter === item.key && styles.activeFilterText
      ]}>
        {item.label}
      </Text>
      {item.count > 0 && (
        <View style={[
          styles.countBadge,
          activeFilter === item.key && styles.activeCountBadge
        ]}>
          <Text style={[
            styles.countText,
            activeFilter === item.key && styles.activeCountText
          ]}>
            {item.count}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderBooking = ({ item }) => (
    <BookingCard
      booking={item}
      onPress={handleBookingPress}
      onCancel={handleCancelBooking}
      onViewDetails={handleViewDetails}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="calendar-outline" size={60} color="#CCC" />
      <Text style={styles.emptyTitle}>
        {activeFilter === 'all' ? 'Nenhum agendamento' : `Nenhum agendamento ${filters.find(f => f.key === activeFilter)?.label.toLowerCase()}`}
      </Text>
      <Text style={styles.emptySubtitle}>
        {activeFilter === 'all' 
          ? 'Seus agendamentos aparecerão aqui'
          : 'Tente selecionar outro filtro'
        }
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#FF6B8A', '#4ECDC4']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>
            
            <Text style={styles.headerTitle}>Meus Agendamentos</Text>
            
            <TouchableOpacity
              style={styles.headerIcon}
              onPress={() => navigation.navigate('BookingHistory')}
            >
              <Ionicons name="time-outline" size={24} color="#FFF" />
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

      {/* Lista de Agendamentos */}
      <FlatList
        data={filteredBookings}
        renderItem={renderBooking}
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
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={
          filteredBookings.length === 0 ? styles.emptyContent : styles.listContent
        }
      />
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
    alignItems: 'center',
    marginBottom: 10,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 10,
  },
  headerIcon: {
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
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#FFF',
  },
  countBadge: {
    backgroundColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginLeft: 8,
    minWidth: 20,
    alignItems: 'center',
  },
  activeCountBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  countText: {
    fontSize: 12,
    color: '#666',
    fontWeight: 'bold',
  },
  activeCountText: {
    color: '#FFF',
  },
  listContent: {
    paddingTop: 16,
    paddingBottom: 100,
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
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default BookingsScreen;
