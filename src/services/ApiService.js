import AsyncStorage from '@react-native-async-storage/async-storage';

class ApiService {
  constructor() {
    // Em produção, essas URLs virão de variáveis de ambiente
    this.baseURL = __DEV__ 
      ? 'http://localhost:3000/api' 
      : 'https://api.findafriend.com';
    
    this.token = null;
  }

  // Configurar token de autenticação
  setAuthToken(token) {
    this.token = token;
    AsyncStorage.setItem('auth_token', token);
  }

  // Obter token salvo
  async getAuthToken() {
    if (!this.token) {
      this.token = await AsyncStorage.getItem('auth_token');
    }
    return this.token;
  }

  // Limpar token
  async clearAuthToken() {
    this.token = null;
    await AsyncStorage.removeItem('auth_token');
  }

  // Método base para fazer requisições
  async makeRequest(endpoint, options = {}) {
    try {
      const token = await this.getAuthToken();
      
      const defaultHeaders = {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` })
      };

      const config = {
        ...options,
        headers: {
          ...defaultHeaders,
          ...options.headers
        }
      };

      const response = await fetch(`${this.baseURL}${endpoint}`, config);
      
      if (!response.ok) {
        if (response.status === 401) {
          // Token expirado ou inválido
          await this.clearAuthToken();
          throw new Error('Sessão expirada. Faça login novamente.');
        }
        
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Erro HTTP: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Erro na requisição:', endpoint, error);
      throw error;
    }
  }

  // ========== AUTENTICAÇÃO ==========
  
  async login(email, password) {
    const response = await this.makeRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    
    if (response.token) {
      await this.setAuthToken(response.token);
    }
    
    return response;
  }

  async register(userData) {
    return await this.makeRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  async logout() {
    try {
      await this.makeRequest('/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Erro no logout:', error);
    } finally {
      await this.clearAuthToken();
    }
  }

  // ========== USUÁRIOS ==========
  
  async getCurrentUser() {
    return await this.makeRequest('/users/me');
  }

  async updateProfile(profileData) {
    return await this.makeRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData)
    });
  }

  async uploadProfilePhoto(imageUri) {
    const formData = new FormData();
    formData.append('photo', {
      uri: imageUri,
      type: 'image/jpeg',
      name: 'profile.jpg'
    });

    return await this.makeRequest('/users/profile/photo', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      body: formData
    });
  }

  // ========== FRIENDS ==========
  
  async getFriends(filters = {}) {
    const queryParams = new URLSearchParams();
    
    if (filters.location) {
      queryParams.append('lat', filters.location.latitude);
      queryParams.append('lng', filters.location.longitude);
      queryParams.append('radius', filters.radius || 50);
    }
    
    if (filters.category) queryParams.append('category', filters.category);
    if (filters.search) queryParams.append('search', filters.search);
    if (filters.priceRange) {
      queryParams.append('minPrice', filters.priceRange.min);
      queryParams.append('maxPrice', filters.priceRange.max);
    }
    
    const endpoint = `/friends${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return await this.makeRequest(endpoint);
  }

  async getFriendById(friendId) {
    return await this.makeRequest(`/friends/${friendId}`);
  }

  async getFriendReviews(friendId, page = 1) {
    return await this.makeRequest(`/friends/${friendId}/reviews?page=${page}`);
  }

  // ========== AGENDAMENTOS ==========
  
  async createBooking(bookingData) {
    return await this.makeRequest('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData)
    });
  }

  async getBookings(status = 'all') {
    const endpoint = status === 'all' ? '/bookings' : `/bookings?status=${status}`;
    return await this.makeRequest(endpoint);
  }

  async getBookingById(bookingId) {
    return await this.makeRequest(`/bookings/${bookingId}`);
  }

  async updateBookingStatus(bookingId, status) {
    return await this.makeRequest(`/bookings/${bookingId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
  }

  async cancelBooking(bookingId, reason) {
    return await this.makeRequest(`/bookings/${bookingId}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }

  // ========== PAGAMENTOS ==========
  
  async createPaymentIntent(bookingId, paymentMethod) {
    return await this.makeRequest('/payments/create-intent', {
      method: 'POST',
      body: JSON.stringify({ bookingId, paymentMethod })
    });
  }

  async confirmPayment(paymentIntentId) {
    return await this.makeRequest('/payments/confirm', {
      method: 'POST',
      body: JSON.stringify({ paymentIntentId })
    });
  }

  async getPaymentHistory() {
    return await this.makeRequest('/payments/history');
  }

  // ========== CHAT ==========
  
  async getChatMessages(chatId, page = 1) {
    return await this.makeRequest(`/chat/${chatId}/messages?page=${page}`);
  }

  async sendMessage(chatId, message) {
    return await this.makeRequest(`/chat/${chatId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ message })
    });
  }

  async getChatList() {
    return await this.makeRequest('/chat');
  }

  // ========== AVALIAÇÕES ==========
  
  async createReview(bookingId, reviewData) {
    return await this.makeRequest(`/bookings/${bookingId}/review`, {
      method: 'POST',
      body: JSON.stringify(reviewData)
    });
  }

  // ========== DENÚNCIAS ==========
  
  async reportUser(userId, reportData) {
    return await this.makeRequest('/reports', {
      method: 'POST',
      body: JSON.stringify({
        reportedUserId: userId,
        ...reportData
      })
    });
  }

  // ========== FAVORITOS ==========
  
  async addToFavorites(friendId) {
    return await this.makeRequest('/favorites', {
      method: 'POST',
      body: JSON.stringify({ friendId })
    });
  }

  async removeFromFavorites(friendId) {
    return await this.makeRequest(`/favorites/${friendId}`, {
      method: 'DELETE'
    });
  }

  async getFavorites() {
    return await this.makeRequest('/favorites');
  }

  // ========== LOCALIZAÇÃO E BUSCA GEOGRÁFICA ==========
  
  async searchFriendsByLocation(locationData) {
    const queryParams = new URLSearchParams();
    
    if (locationData.latitude && locationData.longitude) {
      queryParams.append('lat', locationData.latitude);
      queryParams.append('lng', locationData.longitude);
    }
    
    if (locationData.radius) queryParams.append('radius', locationData.radius);
    if (locationData.city) queryParams.append('city', locationData.city);
    if (locationData.state) queryParams.append('state', locationData.state);
    if (locationData.country) queryParams.append('country', locationData.country);
    
    const endpoint = `/friends/search-by-location${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return await this.makeRequest(endpoint);
  }

  async getNearbyFriends(latitude, longitude, radius = 25) {
    return await this.makeRequest(`/friends/nearby?lat=${latitude}&lng=${longitude}&radius=${radius}`);
  }

  async updateUserLocation(latitude, longitude) {
    return await this.makeRequest('/users/location', {
      method: 'PUT',
      body: JSON.stringify({ latitude, longitude })
    });
  }

  // ========== VERIFICAÇÃO E SEGURANÇA ==========
  
  async uploadVerificationDocument(documentType, fileUri) {
    const formData = new FormData();
    formData.append('document', {
      uri: fileUri,
      type: 'image/jpeg',
      name: 'verification-document.jpg',
    });
    formData.append('documentType', documentType);

    return await this.makeRequest('/verification/upload-document', {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  async getVerificationStatus() {
    return await this.makeRequest('/verification/status');
  }

  async submitVerificationInfo(verificationData) {
    return await this.makeRequest('/verification/submit', {
      method: 'POST',
      body: JSON.stringify(verificationData)
    });
  }

  // ========== ASSINATURAS E PAGAMENTOS AVANÇADOS ==========
  
  async getSubscriptionPlans() {
    return await this.makeRequest('/subscriptions/plans');
  }

  async createSubscription(planId, paymentMethodId) {
    return await this.makeRequest('/subscriptions/create', {
      method: 'POST',
      body: JSON.stringify({ planId, paymentMethodId })
    });
  }

  async cancelSubscription(reason) {
    return await this.makeRequest('/subscriptions/cancel', {
      method: 'POST',
      body: JSON.stringify({ reason })
    });
  }

  async getPayoutMethods() {
    return await this.makeRequest('/payouts/methods');
  }

  async addPayoutMethod(payoutData) {
    return await this.makeRequest('/payouts/methods', {
      method: 'POST',
      body: JSON.stringify(payoutData)
    });
  }

  async requestPayout(amount) {
    return await this.makeRequest('/payouts/request', {
      method: 'POST',
      body: JSON.stringify({ amount })
    });
  }

  async getEarningsReport(period = 'month') {
    return await this.makeRequest(`/earnings/report?period=${period}`);
  }

  // ========== NOTIFICAÇÕES PUSH ==========
  
  async registerPushToken(token, platform) {
    return await this.makeRequest('/notifications/register-token', {
      method: 'POST',
      body: JSON.stringify({ token, platform })
    });
  }

  async updateNotificationPreferences(preferences) {
    return await this.makeRequest('/notifications/preferences', {
      method: 'PUT',
      body: JSON.stringify(preferences)
    });
  }

  async getNotifications(page = 1) {
    return await this.makeRequest(`/notifications?page=${page}`);
  }

  async markNotificationAsRead(notificationId) {
    return await this.makeRequest(`/notifications/${notificationId}/read`, {
      method: 'PUT'
    });
  }

  // ========== ANALYTICS E MÉTRICAS ==========
  
  async trackEvent(eventName, eventData) {
    return await this.makeRequest('/analytics/track', {
      method: 'POST',
      body: JSON.stringify({ event: eventName, data: eventData })
    });
  }

  async getUserAnalytics() {
    return await this.makeRequest('/analytics/user');
  }

  async getFriendAnalytics() {
    return await this.makeRequest('/analytics/friend');
  }

  // ========== CONFIGURAÇÕES AVANÇADAS ==========
  
  async updatePrivacySettings(settings) {
    return await this.makeRequest('/users/privacy', {
      method: 'PUT',
      body: JSON.stringify(settings)
    });
  }

  async deleteAccount(password, reason) {
    return await this.makeRequest('/users/delete-account', {
      method: 'DELETE',
      body: JSON.stringify({ password, reason })
    });
  }

  async exportUserData() {
    return await this.makeRequest('/users/export-data', {
      method: 'POST'
    });
  }
}

export default new ApiService();
