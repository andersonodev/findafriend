import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform, Alert } from 'react-native';
import ApiService from './ApiService';

// Para produção, descomente as linhas do Firebase
// import messaging from '@react-native-firebase/messaging';

class NotificationService {
  constructor() {
    this.token = null;
    this.isPermissionGranted = false;
    this.isInitialized = false;
    this.unsubscribe = null;
  }

  // ========== INICIALIZAÇÃO ==========

  async initialize() {
    try {
      if (this.isInitialized) return true;

      const hasPermission = await this.requestPermissions();
      if (hasPermission) {
        await this.getToken();
        this.setupMessageListeners();
        this.isInitialized = true;
        return true;
      }
      return false;
    } catch (error) {
      console.error('Erro ao inicializar NotificationService:', error);
      return false;
    }
  }

  // Solicitar permissões de notificação
  async requestPermissions() {
    try {
      if (Platform.OS === 'ios') {
        // Para iOS, usar @react-native-firebase/messaging
        // const authStatus = await messaging().requestPermission();
        // this.isPermissionGranted = 
        //   authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        //   authStatus === messaging.AuthorizationStatus.PROVISIONAL;
        
        // Mock para desenvolvimento
        this.isPermissionGranted = true;
      } else {
        // Para Android, as permissões são automáticas com Firebase
        this.isPermissionGranted = true;
      }

      return this.isPermissionGranted;
    } catch (error) {
      console.error('Erro ao solicitar permissões de notificação:', error);
      return false;
    }
  }

  // Obter token FCM
  async getToken() {
    try {
      // Em produção, usar Firebase Cloud Messaging
      // const token = await messaging().getToken();
      
      // Mock para desenvolvimento
      const token = 'mock_fcm_token_' + Math.random().toString(36).substr(2, 9);
      
      this.token = token;
      await AsyncStorage.setItem('fcm_token', token);
      
      console.log('FCM Token:', token);
      
      // Registrar token no backend
      try {
        await ApiService.registerPushToken(token, Platform.OS);
        console.log('Token registrado no backend');
      } catch (error) {
        console.error('Erro ao registrar token no backend:', error);
      }

      return token;
    } catch (error) {
      console.error('Erro ao obter token FCM:', error);
      return null;
    }
  }

  // ========== LISTENERS DE MENSAGENS ==========

  setupMessageListeners() {
    try {
      // Em produção, usar os listeners do Firebase:
      
      // Mensagens em primeiro plano
      // this.unsubscribe = messaging().onMessage(async (remoteMessage) => {
      //   this.handleForegroundMessage(remoteMessage);
      // });

      // Mensagens em segundo plano
      // messaging().setBackgroundMessageHandler(async (remoteMessage) => {
      //   this.handleBackgroundMessage(remoteMessage);
      // });

      // App aberto via notificação
      // messaging().onNotificationOpenedApp((remoteMessage) => {
      //   this.handleNotificationPress(remoteMessage);
      // });

      // App aberto via notificação (app fechado)
      // messaging().getInitialNotification().then((remoteMessage) => {
      //   if (remoteMessage) {
      //     this.handleNotificationPress(remoteMessage);
      //   }
      // });

      console.log('Listeners de mensagem configurados');
    } catch (error) {
      console.error('Erro ao configurar listeners:', error);
    }
  }

  handleForegroundMessage(remoteMessage) {
    console.log('Mensagem em primeiro plano:', remoteMessage);
    
    const { notification, data } = remoteMessage;
    
    if (notification) {
      this.showLocalNotification(notification);
    }

    if (data) {
      this.processNotificationData(data);
    }
  }

  handleBackgroundMessage(remoteMessage) {
    console.log('Mensagem em segundo plano:', remoteMessage);
    
    if (remoteMessage.data) {
      this.processNotificationData(remoteMessage.data, true);
    }
  }

  handleNotificationPress(remoteMessage) {
    console.log('App aberto via notificação:', remoteMessage);
    
    const { data } = remoteMessage;
    
    if (data) {
      this.navigateBasedOnNotification(data);
    }
  }

  // ========== PROCESSAMENTO DE NOTIFICAÇÕES ==========

  processNotificationData(data, isBackground = false) {
    try {
      const notificationType = data.type;
      
      switch (notificationType) {
        case 'new_message':
          this.handleNewMessageNotification(data, isBackground);
          break;
        case 'booking_request':
          this.handleBookingRequestNotification(data, isBackground);
          break;
        case 'booking_confirmed':
          this.handleBookingConfirmedNotification(data, isBackground);
          break;
        case 'payment_received':
          this.handlePaymentNotification(data, isBackground);
          break;
        case 'new_review':
          this.handleNewReviewNotification(data, isBackground);
          break;
        default:
          console.log('Tipo de notificação desconhecido:', notificationType);
      }
    } catch (error) {
      console.error('Erro ao processar notificação:', error);
    }
  }

  handleNewMessageNotification(data, isBackground) {
    console.log('Nova mensagem:', data);
  }

  handleBookingRequestNotification(data, isBackground) {
    console.log('Nova solicitação de agendamento:', data);
  }

  handleBookingConfirmedNotification(data, isBackground) {
    console.log('Agendamento confirmado:', data);
  }

  handlePaymentNotification(data, isBackground) {
    console.log('Pagamento recebido:', data);
  }

  handleNewReviewNotification(data, isBackground) {
    console.log('Nova avaliação:', data);
  }

  navigateBasedOnNotification(data) {
    console.log('Navegando baseado na notificação:', data);
    // Implementar navegação baseada no tipo de notificação
  }

  showLocalNotification(notification) {
    console.log('Exibindo notificação local:', notification);
    // Implementar notificação local para primeiro plano
  }

  // ========== PREFERÊNCIAS ==========

  async updateNotificationPreferences(preferences) {
    try {
      await ApiService.updateNotificationPreferences(preferences);
      await AsyncStorage.setItem('notification_preferences', JSON.stringify(preferences));
      console.log('Preferências de notificação atualizadas');
    } catch (error) {
      console.error('Erro ao atualizar preferências:', error);
      throw error;
    }
  }

  async getNotificationPreferences() {
    try {
      const preferences = await AsyncStorage.getItem('notification_preferences');
      return preferences ? JSON.parse(preferences) : this.getDefaultPreferences();
    } catch (error) {
      console.error('Erro ao obter preferências:', error);
      return this.getDefaultPreferences();
    }
  }

  getDefaultPreferences() {
    return {
      newMessages: true,
      bookingRequests: true,
      bookingConfirmations: true,
      payments: true,
      reviews: true,
      marketing: false
    };
  }

  // ========== TÓPICOS ==========

  async subscribeToTopic(topic) {
    try {
      // await messaging().subscribeToTopic(topic);
      console.log(`Inscrito no tópico: ${topic}`);
    } catch (error) {
      console.error(`Erro ao se inscrever no tópico ${topic}:`, error);
    }
  }

  async unsubscribeFromTopic(topic) {
    try {
      // await messaging().unsubscribeFromTopic(topic);
      console.log(`Desinscrito do tópico: ${topic}`);
    } catch (error) {
      console.error(`Erro ao se desinscrever do tópico ${topic}:`, error);
    }
  }

  // ========== CLEANUP ==========

  cleanup() {
    if (this.unsubscribe) {
      this.unsubscribe();
      this.unsubscribe = null;
    }
    this.isInitialized = false;
  }

  // ========== UTILITÁRIOS ==========

  getTokenValue() {
    return this.token;
  }

  isReady() {
    return this.isInitialized && this.token !== null;
  }
      return token;
    } catch (error) {
      console.error('Erro ao obter token FCM:', error);
      return null;
    }
  }

  // Configurar listeners de notificação
  setupNotificationListeners() {
    // Em produção, configurar com Firebase
    // messaging().onMessage(async remoteMessage => {
    //   this.handleForegroundNotification(remoteMessage);
    // });

    // messaging().onNotificationOpenedApp(remoteMessage => {
    //   this.handleNotificationOpen(remoteMessage);
    // });

    // messaging().getInitialNotification().then(remoteMessage => {
    //   if (remoteMessage) {
    //     this.handleNotificationOpen(remoteMessage);
    //   }
    // });

    console.log('Notification listeners configurados');
  }

  // Lidar com notificação em primeiro plano
  handleForegroundNotification(remoteMessage) {
    const { notification, data } = remoteMessage;
    
    Alert.alert(
      notification.title || 'Nova notificação',
      notification.body || 'Você tem uma nova notificação',
      [
        { text: 'Fechar', style: 'cancel' },
        { 
          text: 'Ver', 
          onPress: () => this.handleNotificationAction(data) 
        }
      ]
    );
  }

  // Lidar com abertura de notificação
  handleNotificationOpen(remoteMessage) {
    const { data } = remoteMessage;
    this.handleNotificationAction(data);
  }

  // Ações baseadas no tipo de notificação
  handleNotificationAction(data) {
    if (!data || !data.type) return;

    switch (data.type) {
      case 'new_message':
        // Navegar para o chat
        this.navigateToChat(data.chatId);
        break;
      
      case 'booking_request':
        // Navegar para detalhes do agendamento
        this.navigateToBooking(data.bookingId);
        break;
      
      case 'booking_confirmed':
      case 'booking_cancelled':
        this.navigateToBookings();
        break;
      
      case 'new_review':
        // Navegar para avaliações
        this.navigateToReviews();
        break;
      
      default:
        console.log('Tipo de notificação desconhecido:', data.type);
    }
  }

  // Métodos de navegação (implementar com navigation service)
  navigateToChat(chatId) {
    // NavigationService.navigate('Chat', { chatId });
    console.log('Navegar para chat:', chatId);
  }

  navigateToBooking(bookingId) {
    // NavigationService.navigate('BookingDetails', { bookingId });
    console.log('Navegar para booking:', bookingId);
  }

  navigateToBookings() {
    // NavigationService.navigate('Bookings');
    console.log('Navegar para bookings');
  }

  navigateToReviews() {
    // NavigationService.navigate('Reviews');
    console.log('Navegar para reviews');
  }

  // Tipos de notificação personalizadas
  async scheduleLocalNotification(title, body, data = {}, delay = 0) {
    // Em produção, usar @react-native-async-storage/async-storage ou similar
    // para notificações locais
    
    setTimeout(() => {
      Alert.alert(title, body, [
        { text: 'OK', onPress: () => this.handleNotificationAction(data) }
      ]);
    }, delay);
  }

  // Notificações específicas do app
  async notifyNewMessage(senderName, message, chatId) {
    await this.scheduleLocalNotification(
      `Nova mensagem de ${senderName}`,
      message,
      { type: 'new_message', chatId }
    );
  }

  async notifyBookingRequest(friendName, bookingId) {
    await this.scheduleLocalNotification(
      'Nova solicitação de agendamento',
      `${friendName} quer agendar um encontro com você`,
      { type: 'booking_request', bookingId }
    );
  }

  async notifyBookingConfirmed(friendName, date, time) {
    await this.scheduleLocalNotification(
      'Agendamento confirmado!',
      `Seu encontro com ${friendName} está confirmado para ${date} às ${time}`,
      { type: 'booking_confirmed' }
    );
  }

  async notifyBookingReminder(friendName, minutes) {
    await this.scheduleLocalNotification(
      'Lembrete de agendamento',
      `Seu encontro com ${friendName} começará em ${minutes} minutos`,
      { type: 'booking_reminder' }
    );
  }

  async notifyPaymentReceived(amount) {
    await this.scheduleLocalNotification(
      'Pagamento recebido',
      `Você recebeu R$ ${amount.toFixed(2)}`,
      { type: 'payment_received' }
    );
  }

  // Configurar badge de notificação (iOS)
  setBadgeCount(count) {
    if (Platform.OS === 'ios') {
      // PushNotificationIOS.setApplicationIconBadgeNumber(count);
      console.log('Badge count definido:', count);
    }
  }

  // Limpar todas as notificações
  clearAllNotifications() {
    // PushNotification.cancelAllLocalNotifications();
    this.setBadgeCount(0);
    console.log('Todas as notificações foram limpas');
  }
}

export default new NotificationService();
