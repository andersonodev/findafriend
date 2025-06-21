import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiService from './ApiService';

class PaymentService {
  constructor() {
    this.stripePromise = null;
    this.mercadoPagoInstance = null;
  }

  // Inicializar Stripe
  async initializeStripe() {
    try {
      // Em produção, inicializar Stripe SDK
      // import { initStripe } from '@stripe/stripe-react-native';
      // await initStripe({
      //   publishableKey: 'pk_test_...',
      //   merchantIdentifier: 'merchant.com.findafriend',
      // });
      
      console.log('Stripe inicializado');
      return true;
    } catch (error) {
      console.error('Erro ao inicializar Stripe:', error);
      return false;
    }
  }

  // Inicializar Mercado Pago
  async initializeMercadoPago() {
    try {
      // Em produção, inicializar Mercado Pago SDK
      // const MercadoPago = require('mercadopago');
      // MercadoPago.configure({
      //   access_token: 'APP_USR-...'
      // });
      
      console.log('Mercado Pago inicializado');
      return true;
    } catch (error) {
      console.error('Erro ao inicializar Mercado Pago:', error);
      return false;
    }
  }

  // Criar Payment Intent (Stripe)
  async createStripePaymentIntent(bookingData) {
    try {
      const { bookingId, amount, currency = 'brl' } = bookingData;
      
      // Em produção, chamar API do backend
      const response = await ApiService.createPaymentIntent(bookingId, 'stripe');
      
      // Mock para desenvolvimento
      const mockPaymentIntent = {
        id: 'pi_' + Math.random().toString(36).substr(2, 9),
        clientSecret: 'pi_test_client_secret',
        amount: amount * 100, // Stripe usa centavos
        currency,
        status: 'requires_payment_method'
      };
      
      return mockPaymentIntent;
    } catch (error) {
      console.error('Erro ao criar Payment Intent:', error);
      throw error;
    }
  }

  // Processar pagamento com cartão (Stripe)
  async processCardPayment(paymentIntentId, paymentMethodData) {
    try {
      // Em produção, usar Stripe SDK
      // import { confirmPayment } from '@stripe/stripe-react-native';
      // const { error, paymentIntent } = await confirmPayment(clientSecret, {
      //   paymentMethodType: 'Card',
      //   paymentMethodData: paymentMethodData
      // });

      // Mock para desenvolvimento
      const mockResult = {
        paymentIntent: {
          id: paymentIntentId,
          status: 'succeeded',
          amount: 10000,
          currency: 'brl'
        }
      };

      // Confirmar pagamento no backend
      await ApiService.confirmPayment(paymentIntentId);
      
      return mockResult;
    } catch (error) {
      console.error('Erro ao processar pagamento:', error);
      throw error;
    }
  }

  // Criar preferência de pagamento (Mercado Pago)
  async createMercadoPagoPreference(bookingData) {
    try {
      const { bookingId, amount, description, friendName } = bookingData;
      
      // Em produção, criar preferência via API
      const preferenceData = {
        items: [
          {
            title: `Agendamento com ${friendName}`,
            description: description,
            quantity: 1,
            currency_id: 'BRL',
            unit_price: amount
          }
        ],
        payer: {
          email: 'cliente@example.com'
        },
        payment_methods: {
          excluded_payment_types: [],
          installments: 12
        },
        back_urls: {
          success: 'findafriend://payment/success',
          failure: 'findafriend://payment/failure',
          pending: 'findafriend://payment/pending'
        },
        auto_return: 'approved',
        external_reference: bookingId
      };

      // Mock para desenvolvimento
      const mockPreference = {
        id: 'pref_' + Math.random().toString(36).substr(2, 9),
        init_point: 'https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=123456',
        sandbox_init_point: 'https://sandbox.mercadopago.com.br/checkout/v1/redirect?pref_id=123456'
      };
      
      return mockPreference;
    } catch (error) {
      console.error('Erro ao criar preferência Mercado Pago:', error);
      throw error;
    }
  }

  // Processar PIX (Mercado Pago)
  async createPixPayment(bookingData) {
    try {
      const { amount, description, bookingId } = bookingData;
      
      // Em produção, criar pagamento PIX via API
      const pixData = {
        transaction_amount: amount,
        description: description,
        payment_method_id: 'pix',
        payer: {
          email: 'cliente@example.com'
        },
        external_reference: bookingId
      };

      // Mock para desenvolvimento
      const mockPixPayment = {
        id: Date.now(),
        status: 'pending',
        qr_code: 'iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAA...',
        qr_code_base64: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAA...',
        ticket_url: 'https://www.mercadopago.com.br/payments/123456/ticket?caller_id=123456&hash=abc123',
        expiration_date: new Date(Date.now() + 30 * 60 * 1000).toISOString() // 30 minutos
      };
      
      return mockPixPayment;
    } catch (error) {
      console.error('Erro ao criar pagamento PIX:', error);
      throw error;
    }
  }

  // Verificar status do pagamento
  async checkPaymentStatus(paymentId, provider = 'stripe') {
    try {
      if (provider === 'stripe') {
        // Em produção, verificar via Stripe API
        return {
          id: paymentId,
          status: 'succeeded',
          amount: 10000,
          currency: 'brl'
        };
      } else if (provider === 'mercadopago') {
        // Em produção, verificar via Mercado Pago API
        return {
          id: paymentId,
          status: 'approved',
          status_detail: 'accredited',
          amount: 100.00,
          currency_id: 'BRL'
        };
      }
    } catch (error) {
      console.error('Erro ao verificar status do pagamento:', error);
      throw error;
    }
  }

  // Processar reembolso
  async processRefund(paymentId, amount, reason) {
    try {
      // Em produção, processar via API do backend
      const refundData = {
        paymentId,
        amount,
        reason,
        status: 'processing'
      };

      // Mock para desenvolvimento
      const mockRefund = {
        id: 'refund_' + Math.random().toString(36).substr(2, 9),
        paymentId,
        amount,
        status: 'succeeded',
        created: new Date().toISOString()
      };
      
      return mockRefund;
    } catch (error) {
      console.error('Erro ao processar reembolso:', error);
      throw error;
    }
  }

  // Salvar método de pagamento
  async savePaymentMethod(paymentMethodData) {
    try {
      const savedMethods = await this.getSavedPaymentMethods();
      const newMethod = {
        id: 'pm_' + Math.random().toString(36).substr(2, 9),
        ...paymentMethodData,
        createdAt: new Date().toISOString()
      };
      
      savedMethods.push(newMethod);
      await AsyncStorage.setItem('saved_payment_methods', JSON.stringify(savedMethods));
      
      return newMethod;
    } catch (error) {
      console.error('Erro ao salvar método de pagamento:', error);
      throw error;
    }
  }

  // Obter métodos de pagamento salvos
  async getSavedPaymentMethods() {
    try {
      const methods = await AsyncStorage.getItem('saved_payment_methods');
      return methods ? JSON.parse(methods) : [];
    } catch (error) {
      console.error('Erro ao buscar métodos de pagamento salvos:', error);
      return [];
    }
  }

  // Remover método de pagamento
  async removePaymentMethod(methodId) {
    try {
      const savedMethods = await this.getSavedPaymentMethods();
      const filteredMethods = savedMethods.filter(method => method.id !== methodId);
      await AsyncStorage.setItem('saved_payment_methods', JSON.stringify(filteredMethods));
      return true;
    } catch (error) {
      console.error('Erro ao remover método de pagamento:', error);
      return false;
    }
  }

  // Calcular taxas da plataforma
  calculatePlatformFees(amount) {
    const platformFeePercentage = 0.10; // 10%
    const platformFee = amount * platformFeePercentage;
    const friendAmount = amount - platformFee;
    
    return {
      totalAmount: amount,
      platformFee,
      friendAmount,
      platformFeePercentage: platformFeePercentage * 100
    };
  }

  // Obter histórico de pagamentos
  async getPaymentHistory() {
    try {
      // Em produção, buscar via API
      const history = await ApiService.getPaymentHistory();
      
      // Mock para desenvolvimento
      const mockHistory = [
        {
          id: 'pay_1',
          bookingId: 'b1',
          friendName: 'Maria Silva',
          amount: 135.00,
          status: 'completed',
          method: 'card',
          date: new Date(Date.now() - 86400000).toISOString(),
          type: 'payment'
        },
        {
          id: 'pay_2',
          bookingId: 'b2',
          friendName: 'João Santos',
          amount: 104.00,
          status: 'pending',
          method: 'pix',
          date: new Date(Date.now() - 172800000).toISOString(),
          type: 'payment'
        }
      ];
      
      return { data: mockHistory };
    } catch (error) {
      console.error('Erro ao buscar histórico de pagamentos:', error);
      throw error;
    }
  }

  // Configurar webhook para receber notificações de pagamento
  async setupWebhookNotifications() {
    try {
      // Em produção, configurar webhooks no backend
      console.log('Webhook notifications configuradas');
      return true;
    } catch (error) {
      console.error('Erro ao configurar webhook notifications:', error);
      return false;
    }
  }

  // Validar dados do cartão
  validateCardData(cardData) {
    const { number, expiry, cvc, name } = cardData;
    
    const errors = {};
    
    // Validar número do cartão (básico)
    if (!number || number.replace(/\s/g, '').length < 13) {
      errors.number = 'Número do cartão inválido';
    }
    
    // Validar validade
    if (!expiry || !/^\d{2}\/\d{2}$/.test(expiry)) {
      errors.expiry = 'Data de validade inválida (MM/AA)';
    }
    
    // Validar CVC
    if (!cvc || cvc.length < 3) {
      errors.cvc = 'Código de segurança inválido';
    }
    
    // Validar nome
    if (!name || name.trim().length < 2) {
      errors.name = 'Nome do portador é obrigatório';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  // Detectar bandeira do cartão
  detectCardBrand(cardNumber) {
    const number = cardNumber.replace(/\s/g, '');
    
    if (/^4/.test(number)) return 'visa';
    if (/^5[1-5]/.test(number)) return 'mastercard';
    if (/^3[47]/.test(number)) return 'amex';
    if (/^6(?:011|5)/.test(number)) return 'discover';
    if (/^35/.test(number)) return 'jcb';
    if (/^30[0-5]/.test(number)) return 'diners';
    
    return 'unknown';
  }
}

export default new PaymentService();
