// Tipos e interfaces para o app FindAFriend

// Status de Reserva
export const BookingStatus = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

// Tipos de Usuário
export const UserType = {
  CLIENT: 'client',
  FRIEND: 'friend',
  ADMIN: 'admin'
};

// Tipos de Notificação
export const NotificationType = {
  BOOKING_REQUEST: 'booking_request',
  BOOKING_CONFIRMED: 'booking_confirmed',
  BOOKING_CANCELLED: 'booking_cancelled',
  MESSAGE: 'message',
  PAYMENT: 'payment',
  REVIEW: 'review'
};

// Status de Pagamento
export const PaymentStatus = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REFUNDED: 'refunded'
};

// Status do Amigo
export const FriendStatus = {
  AVAILABLE: 'available',
  BUSY: 'busy',
  OFFLINE: 'offline'
};

// Tipos de Serviços
export const ServiceTypes = {
  COMPANIONSHIP: 'companionship',
  CONVERSATION: 'conversation',
  ENTERTAINMENT: 'entertainment',
  ACTIVITIES: 'activities',
  EMOTIONAL_SUPPORT: 'emotional_support',
  STUDY_BUDDY: 'study_buddy',
  WORKOUT_PARTNER: 'workout_partner',
  TRAVEL_COMPANION: 'travel_companion',
  HOBBY_SHARING: 'hobby_sharing',
  LANGUAGE_EXCHANGE: 'language_exchange'
};

export default {
  BookingStatus,
  UserType,
  NotificationType,
  PaymentStatus,
  FriendStatus,
  ServiceTypes
};
