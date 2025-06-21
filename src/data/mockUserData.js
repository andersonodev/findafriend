import { BookingStatus, ServiceTypes } from '../types';

export const mockBookings = [
  {
    id: 'b1',
    friendId: '1',
    friendName: 'Maria Silva',
    friendAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face',
    date: '2024-01-20',
    startTime: '14:00',
    endTime: '17:00',
    duration: 3,
    services: [ServiceTypes.COMPANIONSHIP, ServiceTypes.CONVERSATION],
    description: 'Gostaria de conversar e talvez cozinhar juntos',
    totalPrice: 135.00,
    platformFee: 13.50,
    friendPrice: 121.50,
    status: BookingStatus.CONFIRMED,
    createdAt: '2024-01-15T10:00:00.000Z',
    location: 'São Paulo, SP'
  },
  {
    id: 'b2',
    friendId: '2',
    friendName: 'João Santos',
    friendAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
    date: '2024-01-18',
    startTime: '19:00',
    endTime: '21:00',
    duration: 2,
    services: [ServiceTypes.ENTERTAINMENT, ServiceTypes.ACTIVITIES],
    description: 'Jogar videogame e assistir filmes',
    totalPrice: 104.00,
    platformFee: 10.40,
    friendPrice: 93.60,
    status: BookingStatus.PENDING,
    createdAt: '2024-01-15T11:30:00.000Z',
    location: 'Rio de Janeiro, RJ'
  },
  {
    id: 'b3',
    friendId: '3',
    friendName: 'Ana Costa',
    friendAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face',
    date: '2024-01-12',
    startTime: '15:00',
    endTime: '18:00',
    duration: 3,
    services: [ServiceTypes.ACTIVITIES, ServiceTypes.EMOTIONAL_SUPPORT],
    description: 'Sessão de yoga e fotografia na natureza',
    totalPrice: 114.00,
    platformFee: 11.40,
    friendPrice: 102.60,
    status: BookingStatus.COMPLETED,
    createdAt: '2024-01-08T14:20:00.000Z',
    location: 'Belo Horizonte, MG'
  }
];

export const mockEarnings = [
  {
    id: 'e1',
    bookingId: 'b3',
    clientName: 'Cliente Anônimo',
    date: '2024-01-12',
    duration: 3,
    grossAmount: 114.00,
    platformFee: 11.40,
    netAmount: 102.60,
    status: 'PAID',
    paidAt: '2024-01-13T10:00:00.000Z'
  },
  {
    id: 'e2',
    bookingId: 'b4',
    clientName: 'Cliente Anônimo',
    date: '2024-01-10',
    duration: 2,
    grossAmount: 90.00,
    platformFee: 9.00,
    netAmount: 81.00,
    status: 'PAID',
    paidAt: '2024-01-11T15:30:00.000Z'
  },
  {
    id: 'e3',
    bookingId: 'b5',
    clientName: 'Cliente Anônimo',
    date: '2024-01-08',
    duration: 4,
    grossAmount: 200.00,
    platformFee: 20.00,
    netAmount: 180.00,
    status: 'PAID',
    paidAt: '2024-01-09T09:15:00.000Z'
  }
];

export const mockUserProfile = {
  id: 'current_user',
  name: 'Anderson Usuário',
  email: 'anderson@example.com',
  phone: '(11) 99999-9999',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  userType: 'CLIENT', // CLIENT ou FRIEND
  location: 'São Paulo, SP',
  memberSince: '2024-01-01',
  // Específico para FRIEND
  bio: '',
  interests: [],
  services: [],
  pricePerHour: 0,
  isVerified: false,
  balance: 363.60,
  totalEarnings: 1250.00,
  totalBookings: 15,
  rating: 0,
  reviewsCount: 0
};
