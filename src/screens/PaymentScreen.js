import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
  ActivityIndicator
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import Button from '../components/Button';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';
import PaymentService from '../services/PaymentService';
import NotificationService from '../services/NotificationService';

const PaymentScreen = ({ navigation, route }) => {
  const { booking, friend } = route.params;
  
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [pixData, setPixData] = useState(null);
  const [savedCards, setSavedCards] = useState([]);

  useEffect(() => {
    loadSavedPaymentMethods();
    PaymentService.initializeStripe();
    PaymentService.initializeMercadoPago();
  }, []);

  const loadSavedPaymentMethods = async () => {
    try {
      const methods = await PaymentService.getSavedPaymentMethods();
      setSavedCards(methods.filter(method => method.type === 'card'));
    } catch (error) {
      console.error('Erro ao carregar métodos salvos:', error);
    }
  };

  const handleCardNumberChange = (text) => {
    // Formatar número do cartão (4 dígitos com espaço)
    const formatted = text.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
    if (formatted.length <= 19) {
      setCardData(prev => ({ ...prev, number: formatted }));
    }
  };

  const handleExpiryChange = (text) => {
    // Formatar data de validade (MM/AA)
    const formatted = text.replace(/\D/g, '').replace(/(\d{2})(\d{1,2})/, '$1/$2');
    if (formatted.length <= 5) {
      setCardData(prev => ({ ...prev, expiry: formatted }));
    }
  };

  const handleCvcChange = (text) => {
    const formatted = text.replace(/\D/g, '');
    if (formatted.length <= 4) {
      setCardData(prev => ({ ...prev, cvc: formatted }));
    }
  };

  const getCardBrand = () => {
    return PaymentService.detectCardBrand(cardData.number);
  };

  const validateAndProcessPayment = async () => {
    if (selectedPaymentMethod === 'card') {
      const validation = PaymentService.validateCardData(cardData);
      if (!validation.isValid) {
        const firstError = Object.values(validation.errors)[0];
        Alert.alert('Dados inválidos', firstError);
        return;
      }
      await processCardPayment();
    } else if (selectedPaymentMethod === 'pix') {
      await processPixPayment();
    }
  };

  const processCardPayment = async () => {
    try {
      setIsProcessing(true);

      // Criar Payment Intent
      const paymentIntent = await PaymentService.createStripePaymentIntent({
        bookingId: booking.id,
        amount: booking.totalAmount,
        currency: 'brl'
      });

      // Processar pagamento
      const result = await PaymentService.processCardPayment(
        paymentIntent.id,
        {
          card: cardData
        }
      );

      if (result.paymentIntent.status === 'succeeded') {
        await handlePaymentSuccess(result.paymentIntent);
      }

    } catch (error) {
      console.error('Erro no pagamento:', error);
      Alert.alert('Erro no pagamento', 'Não foi possível processar o pagamento. Tente novamente.');
    } finally {
      setIsProcessing(false);
    }
  };

  const processPixPayment = async () => {
    try {
      setIsProcessing(true);

      const pixPayment = await PaymentService.createPixPayment({
        amount: booking.totalAmount,
        description: `Agendamento com ${friend.name}`,
        bookingId: booking.id
      });

      setPixData(pixPayment);
      setIsProcessing(false);

      // Iniciar polling para verificar status do pagamento
      startPixStatusPolling(pixPayment.id);

    } catch (error) {
      console.error('Erro ao criar PIX:', error);
      Alert.alert('Erro', 'Não foi possível gerar o PIX. Tente novamente.');
      setIsProcessing(false);
    }
  };

  const startPixStatusPolling = (paymentId) => {
    const interval = setInterval(async () => {
      try {
        const status = await PaymentService.checkPaymentStatus(paymentId, 'mercadopago');
        
        if (status.status === 'approved') {
          clearInterval(interval);
          await handlePaymentSuccess(status);
        }
      } catch (error) {
        console.error('Erro ao verificar status PIX:', error);
      }
    }, 5000); // Verificar a cada 5 segundos

    // Parar polling após 15 minutos
    setTimeout(() => {
      clearInterval(interval);
    }, 15 * 60 * 1000);
  };

  const handlePaymentSuccess = async (paymentData) => {
    try {
      // Notificar sucesso
      await NotificationService.notifyBookingConfirmed(
        friend.name,
        booking.date,
        booking.startTime
      );

      // Navegar para tela de sucesso
      navigation.replace('Success', {
        type: 'payment',
        booking,
        friend,
        paymentData
      });

    } catch (error) {
      console.error('Erro pós-pagamento:', error);
    }
  };

  const renderPaymentMethodSelector = () => (
    <View style={styles.paymentMethodContainer}>
      <Text style={styles.sectionTitle}>Método de Pagamento</Text>
      
      <TouchableOpacity
        style={[
          styles.paymentMethodOption,
          selectedPaymentMethod === 'card' && styles.paymentMethodSelected
        ]}
        onPress={() => setSelectedPaymentMethod('card')}
      >
        <MaterialCommunityIcons name="credit-card" size={24} color={Colors.primary.main} />
        <Text style={styles.paymentMethodText}>Cartão de Crédito/Débito</Text>
        <View style={styles.paymentMethodCheck}>
          {selectedPaymentMethod === 'card' && (
            <Ionicons name="checkmark" size={20} color={Colors.primary.main} />
          )}
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.paymentMethodOption,
          selectedPaymentMethod === 'pix' && styles.paymentMethodSelected
        ]}
        onPress={() => setSelectedPaymentMethod('pix')}
      >
        <MaterialCommunityIcons name="qrcode" size={24} color={Colors.primary.main} />
        <Text style={styles.paymentMethodText}>PIX</Text>
        <Text style={styles.paymentMethodSubtext}>Pagamento instantâneo</Text>
        <View style={styles.paymentMethodCheck}>
          {selectedPaymentMethod === 'pix' && (
            <Ionicons name="checkmark" size={20} color={Colors.primary.main} />
          )}
        </View>
      </TouchableOpacity>
    </View>
  );

  const renderCardForm = () => (
    <View style={styles.cardFormContainer}>
      <Text style={styles.sectionTitle}>Dados do Cartão</Text>
      
      <View style={styles.cardNumberContainer}>
        <TextInput
          style={[styles.input, styles.cardNumberInput]}
          placeholder="0000 0000 0000 0000"
          value={cardData.number}
          onChangeText={handleCardNumberChange}
          keyboardType="numeric"
          maxLength={19}
        />
        {getCardBrand() !== 'unknown' && (
          <View style={styles.cardBrandIcon}>
            <Text style={styles.cardBrandText}>{getCardBrand().toUpperCase()}</Text>
          </View>
        )}
      </View>

      <View style={styles.cardDetailsRow}>
        <TextInput
          style={[styles.input, styles.expiryInput]}
          placeholder="MM/AA"
          value={cardData.expiry}
          onChangeText={handleExpiryChange}
          keyboardType="numeric"
          maxLength={5}
        />
        <TextInput
          style={[styles.input, styles.cvcInput]}
          placeholder="CVC"
          value={cardData.cvc}
          onChangeText={handleCvcChange}
          keyboardType="numeric"
          maxLength={4}
          secureTextEntry
        />
      </View>

      <TextInput
        style={styles.input}
        placeholder="Nome do portador"
        value={cardData.name}
        onChangeText={(text) => setCardData(prev => ({ ...prev, name: text }))}
        autoCapitalize="words"
      />
    </View>
  );

  const renderPixDisplay = () => (
    <View style={styles.pixContainer}>
      <Text style={styles.sectionTitle}>Pagamento PIX</Text>
      
      {pixData ? (
        <View style={styles.pixDataContainer}>
          <View style={styles.qrCodeContainer}>
            <Image
              source={{ uri: pixData.qr_code_base64 }}
              style={styles.qrCodeImage}
              resizeMode="contain"
            />
          </View>
          
          <Text style={styles.pixInstructions}>
            Escaneie o QR Code com o app do seu banco ou copie o código PIX
          </Text>
          
          <TouchableOpacity
            style={styles.pixCopyButton}
            onPress={() => {
              // Copiar código PIX para clipboard
              Alert.alert('Código copiado', 'Código PIX copiado para a área de transferência');
            }}
          >
            <Ionicons name="copy" size={20} color={Colors.primary.main} />
            <Text style={styles.pixCopyText}>Copiar código PIX</Text>
          </TouchableOpacity>

          <Text style={styles.pixExpiration}>
            Expira em: {new Date(pixData.expiration_date).toLocaleTimeString('pt-BR')}
          </Text>
        </View>
      ) : (
        <Text style={styles.pixGeneratingText}>Gerando código PIX...</Text>
      )}
    </View>
  );

  const renderBookingSummary = () => (
    <View style={styles.summaryContainer}>
      <Text style={styles.sectionTitle}>Resumo do Agendamento</Text>
      
      <View style={styles.friendInfo}>
        <Image source={{ uri: friend.profilePicture }} style={styles.friendAvatar} />
        <View style={styles.friendDetails}>
          <Text style={styles.friendName}>{friend.name}</Text>
          <Text style={styles.bookingDate}>
            {new Date(booking.date).toLocaleDateString('pt-BR')} às {booking.startTime}
          </Text>
          <Text style={styles.bookingDuration}>{booking.duration} hora(s)</Text>
        </View>
      </View>

      <View style={styles.priceBreakdown}>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Valor por hora</Text>
          <Text style={styles.priceValue}>R$ {friend.pricePerHour.toFixed(2)}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Duração</Text>
          <Text style={styles.priceValue}>{booking.duration}h</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Subtotal</Text>
          <Text style={styles.priceValue}>R$ {booking.friendAmount.toFixed(2)}</Text>
        </View>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Taxa da plataforma</Text>
          <Text style={styles.priceValue}>R$ {booking.platformFee.toFixed(2)}</Text>
        </View>
        <View style={[styles.priceRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>R$ {booking.totalAmount.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background.primary} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pagamento</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderBookingSummary()}
        {renderPaymentMethodSelector()}
        
        {selectedPaymentMethod === 'card' && renderCardForm()}
        {selectedPaymentMethod === 'pix' && pixData && renderPixDisplay()}
      </ScrollView>

      {/* Footer com botão de pagamento */}
      <View style={styles.footer}>
        <Button
          title={
            isProcessing 
              ? 'Processando...' 
              : selectedPaymentMethod === 'pix' && pixData
                ? 'Aguardando pagamento PIX'
                : `Pagar R$ ${booking.totalAmount.toFixed(2)}`
          }
          onPress={validateAndProcessPayment}
          disabled={isProcessing || (selectedPaymentMethod === 'pix' && pixData)}
          loading={isProcessing}
          style={styles.payButton}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  backButton: {
    padding: Spacing.xs,
    marginRight: Spacing.sm,
  },
  headerTitle: {
    ...Typography.styles.h2,
    color: Colors.text.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  summaryContainer: {
    marginVertical: Spacing.md,
    padding: Spacing.md,
    backgroundColor: Colors.background.secondary,
    borderRadius: BorderRadius.md,
  },
  sectionTitle: {
    ...Typography.styles.h3,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  friendInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  friendAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: Spacing.md,
  },
  friendDetails: {
    flex: 1,
  },
  friendName: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  bookingDate: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginBottom: Spacing.xs,
  },
  bookingDuration: {
    ...Typography.styles.body2,
    color: Colors.text.tertiary,
  },
  priceBreakdown: {
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
    paddingTop: Spacing.md,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  priceLabel: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  priceValue: {
    ...Typography.styles.body2,
    color: Colors.text.primary,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
    paddingTop: Spacing.sm,
    marginTop: Spacing.sm,
  },
  totalLabel: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
  },
  totalValue: {
    ...Typography.styles.h4,
    color: Colors.primary.main,
  },
  paymentMethodContainer: {
    marginBottom: Spacing.md,
  },
  paymentMethodOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.background.secondary,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  paymentMethodSelected: {
    borderColor: Colors.primary.main,
    backgroundColor: Colors.primary.light,
  },
  paymentMethodText: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  paymentMethodSubtext: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  paymentMethodCheck: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardFormContainer: {
    marginBottom: Spacing.md,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border.medium,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    backgroundColor: Colors.background.primary,
    ...Typography.styles.body1,
    marginBottom: Spacing.sm,
  },
  cardNumberContainer: {
    position: 'relative',
  },
  cardNumberInput: {
    paddingRight: 60,
  },
  cardBrandIcon: {
    position: 'absolute',
    right: Spacing.md,
    top: Spacing.md,
  },
  cardBrandText: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    fontWeight: 'bold',
  },
  cardDetailsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  expiryInput: {
    flex: 1,
  },
  cvcInput: {
    flex: 1,
  },
  pixContainer: {
    marginBottom: Spacing.md,
  },
  pixDataContainer: {
    alignItems: 'center',
  },
  qrCodeContainer: {
    backgroundColor: Colors.background.primary,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  qrCodeImage: {
    width: 200,
    height: 200,
  },
  pixInstructions: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  pixCopyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  pixCopyText: {
    ...Typography.styles.body2,
    color: Colors.primary.main,
    marginLeft: Spacing.xs,
  },
  pixExpiration: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
  },
  pixGeneratingText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginVertical: Spacing.lg,
  },
  footer: {
    padding: Spacing.md,
    backgroundColor: Colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
  },
  payButton: {
    backgroundColor: Colors.primary.main,
  },
});

export default PaymentScreen;
