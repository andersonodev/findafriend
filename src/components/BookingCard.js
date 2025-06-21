import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';
import { BookingStatus } from '../types';

const BookingCard = ({ booking, onPress, onCancel, onViewDetails }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case BookingStatus.CONFIRMED:
        return '#4CAF50';
      case BookingStatus.PENDING:
        return '#FF9800';
      case BookingStatus.COMPLETED:
        return '#2196F3';
      case BookingStatus.CANCELLED:
        return '#F44336';
      default:
        return '#757575';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case BookingStatus.CONFIRMED:
        return 'Confirmado';
      case BookingStatus.PENDING:
        return 'Pendente';
      case BookingStatus.COMPLETED:
        return 'Concluído';
      case BookingStatus.CANCELLED:
        return 'Cancelado';
      default:
        return 'Desconhecido';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  const formatPrice = (price) => {
    return `R$ ${price.toFixed(2).replace('.', ',')}`;
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress && onPress(booking)}
      activeOpacity={0.8}
    >
      <View style={styles.cardHeader}>
        <View style={styles.friendInfo}>
          <Text style={styles.friendName}>{booking.friendName}</Text>
          <Text style={styles.bookingDate}>
            {formatDate(booking.date)} • {booking.startTime} - {booking.endTime}
          </Text>
        </View>
        
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(booking.status) }]}>
          <Text style={styles.statusText}>{getStatusText(booking.status)}</Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.description} numberOfLines={2}>
          {booking.description}
        </Text>
        
        <View style={styles.servicesList}>
          {booking.services?.slice(0, 2).map((service, index) => (
            <View key={index} style={styles.serviceTag}>
              <Text style={styles.serviceText}>{service}</Text>
            </View>
          ))}
          {booking.services?.length > 2 && (
            <Text style={styles.moreServices}>+{booking.services.length - 2}</Text>
          )}
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.priceInfo}>
          <Text style={styles.duration}>{booking.duration}h</Text>
          <Text style={styles.price}>{formatPrice(booking.totalPrice)}</Text>
        </View>

        <View style={styles.actions}>
          {booking.status === BookingStatus.PENDING && onCancel && (
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => onCancel(booking)}
            >
              <Ionicons name="close-outline" size={16} color="#F44336" />
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>
          )}
          
          <TouchableOpacity
            style={styles.detailsButton}
            onPress={() => onViewDetails && onViewDetails(booking)}
          >
            <Text style={styles.detailsText}>Detalhes</Text>
            <Ionicons name="chevron-forward-outline" size={16} color="#FF6B8A" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  friendInfo: {
    flex: 1,
  },
  friendName: {
    ...Typography.styles.body1,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text.primary,
    marginBottom: 2,
  },
  bookingDate: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: Typography.fontWeight.medium,
    color: '#FFF',
  },
  cardContent: {
    marginBottom: Spacing.sm,
  },
  description: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    lineHeight: 20,
    marginBottom: Spacing.sm,
  },
  servicesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  serviceTag: {
    backgroundColor: '#F0F8FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 6,
    marginBottom: 4,
  },
  serviceText: {
    fontSize: 12,
    color: '#4ECDC4',
    fontWeight: Typography.fontWeight.medium,
  },
  moreServices: {
    fontSize: 12,
    color: Colors.text.secondary,
    fontStyle: 'italic',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  priceInfo: {
    alignItems: 'flex-start',
  },
  duration: {
    fontSize: 12,
    color: Colors.text.secondary,
    marginBottom: 2,
  },
  price: {
    ...Typography.styles.body1,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary.main,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: Spacing.sm,
  },
  cancelText: {
    fontSize: 12,
    color: '#F44336',
    marginLeft: 4,
    fontWeight: Typography.fontWeight.medium,
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailsText: {
    fontSize: 12,
    color: '#FF6B8A',
    marginRight: 4,
    fontWeight: Typography.fontWeight.medium,
  },
});

export default BookingCard;