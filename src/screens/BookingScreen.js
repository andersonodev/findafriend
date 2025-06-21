import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';

import Button from '../components/Button';
import { Colors, Elevations } from '../constants/Colors';
import { Layout, Spacing, BorderRadius, Typography } from '../constants/Layout';
import ApiService from '../services/ApiService';
import PaymentService from '../services/PaymentService';
import NotificationService from '../services/NotificationService';

const BookingScreen = ({ navigation, route }) => {
  const { friend } = route?.params || {};
  
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    selectedDate: null,
    selectedTime: null,
    duration: 2,
    message: '',
    services: [],
  });

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00',
    '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ];

  const durations = [
    { value: 1, label: '1 hora', price: friend?.pricePerHour || 45 },
    { value: 2, label: '2 horas', price: (friend?.pricePerHour || 45) * 2 },
    { value: 3, label: '3 horas', price: (friend?.pricePerHour || 45) * 3 },
    { value: 4, label: '4 horas', price: (friend?.pricePerHour || 45) * 4 },
  ];

  const calculateTotal = () => {
    const basePrice = (friend?.pricePerHour || 45) * bookingData.duration;
    const platformFee = basePrice * 0.1; // 10% de taxa da plataforma
    return {
      basePrice,
      platformFee,
      total: basePrice + platformFee,
    };
  };

  const handleDateSelect = (day) => {
    setBookingData(prev => ({ ...prev, selectedDate: day.dateString }));
  };

  const handleTimeSelect = (time) => {
    setBookingData(prev => ({ ...prev, selectedTime: time }));
  };

  const handleDurationSelect = (duration) => {
    setBookingData(prev => ({ ...prev, duration }));
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!bookingData.selectedDate || !bookingData.selectedTime) {
        Alert.alert('Atenção', 'Por favor, selecione data e horário');
        return;
      }
    }
    
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleConfirmBooking = async () => {
    try {
      // Calcular taxas da plataforma
      const fees = PaymentService.calculatePlatformFees(
        (friend?.pricePerHour || 45) * bookingData.duration
      );

      // Criar agendamento
      const bookingPayload = {
        friendId: friend.id,
        date: bookingData.selectedDate,
        startTime: bookingData.selectedTime,
        duration: bookingData.duration,
        services: bookingData.services,
        message: bookingData.message,
        totalAmount: fees.totalAmount,
        platformFee: fees.platformFee,
        friendAmount: fees.friendAmount
      };

      // Em produção, usar ApiService
      // const bookingResponse = await ApiService.createBooking(bookingPayload);
      
      // Mock para desenvolvimento
      const mockBooking = {
        id: 'booking_' + Date.now(),
        ...bookingPayload,
        status: 'pending_payment',
        createdAt: new Date().toISOString()
      };

      // Navegar para tela de pagamento
      navigation.navigate('Payment', { 
        booking: mockBooking,
        friend: friend
      });

      // Notificar o Friend sobre nova solicitação
      await NotificationService.notifyBookingRequest(friend.name, mockBooking.id);

    } catch (error) {
      console.error('Erro ao confirmar agendamento:', error);
      Alert.alert(
        'Erro',
        'Não foi possível confirmar o agendamento. Tente novamente.',
        [{ text: 'OK' }]
      );
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {[1, 2, 3].map((step) => (
        <View key={step} style={styles.stepContainer}>
          <View style={[
            styles.stepCircle,
            step <= currentStep && styles.stepCircleActive,
            step < currentStep && styles.stepCircleCompleted,
          ]}>
            {step < currentStep ? (
              <Ionicons name="checkmark" size={16} color={Colors.text.inverse} />
            ) : (
              <Text style={[
                styles.stepNumber,
                step <= currentStep && styles.stepNumberActive,
              ]}>
                {step}
              </Text>
            )}
          </View>
          {step < 3 && (
            <View style={[
              styles.stepLine,
              step < currentStep && styles.stepLineCompleted,
            ]} />
          )}
        </View>
      ))}
    </View>
  );

  const renderStep1 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Quando você gostaria de se encontrar?</Text>
      
      {/* Calendário */}
      <View style={styles.calendarContainer}>
        <Calendar
          onDayPress={handleDateSelect}
          markedDates={{
            [bookingData.selectedDate]: {
              selected: true,
              selectedColor: Colors.primary.main,
            },
          }}
          minDate={new Date().toISOString().split('T')[0]}
          theme={{
            backgroundColor: 'transparent',
            calendarBackground: 'transparent',
            textSectionTitleColor: Colors.text.secondary,
            selectedDayBackgroundColor: Colors.primary.main,
            selectedDayTextColor: Colors.text.inverse,
            todayTextColor: Colors.primary.main,
            dayTextColor: Colors.text.primary,
            textDisabledColor: Colors.text.tertiary,
            dotColor: Colors.primary.main,
            selectedDotColor: Colors.text.inverse,
            arrowColor: Colors.primary.main,
            monthTextColor: Colors.text.primary,
            indicatorColor: Colors.primary.main,
            textDayFontFamily: 'System',
            textMonthFontFamily: 'System',
            textDayHeaderFontFamily: 'System',
            textDayFontWeight: '400',
            textMonthFontWeight: '600',
            textDayHeaderFontWeight: '400',
            textDayFontSize: 16,
            textMonthFontSize: 18,
            textDayHeaderFontSize: 14,
          }}
        />
      </View>

      {/* Horários disponíveis */}
      {bookingData.selectedDate && (
        <View style={styles.timeSlotsContainer}>
          <Text style={styles.sectionTitle}>Horários disponíveis</Text>
          <View style={styles.timeSlots}>
            {timeSlots.map((time) => (
              <TouchableOpacity
                key={time}
                style={[
                  styles.timeSlot,
                  bookingData.selectedTime === time && styles.timeSlotSelected,
                ]}
                onPress={() => handleTimeSelect(time)}
              >
                <Text style={[
                  styles.timeSlotText,
                  bookingData.selectedTime === time && styles.timeSlotTextSelected,
                ]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Por quanto tempo?</Text>
      
      {/* Duração */}
      <View style={styles.durationsContainer}>
        {durations.map((duration) => (
          <TouchableOpacity
            key={duration.value}
            style={[
              styles.durationOption,
              bookingData.duration === duration.value && styles.durationOptionSelected,
            ]}
            onPress={() => handleDurationSelect(duration.value)}
          >
            <View style={styles.durationInfo}>
              <Text style={[
                styles.durationLabel,
                bookingData.duration === duration.value && styles.durationLabelSelected,
              ]}>
                {duration.label}
              </Text>
              <Text style={[
                styles.durationPrice,
                bookingData.duration === duration.value && styles.durationPriceSelected,
              ]}>
                R$ {duration.price}
              </Text>
            </View>
            {bookingData.duration === duration.value && (
              <Ionicons name="checkmark-circle" size={24} color={Colors.primary.main} />
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Mensagem opcional */}
      <View style={styles.messageContainer}>
        <Text style={styles.sectionTitle}>Mensagem para {friend?.name}</Text>
        <TextInput
          style={styles.messageInput}
          placeholder="Conte um pouco sobre o que vocês podem fazer juntos..."
          multiline
          numberOfLines={4}
          value={bookingData.message}
          onChangeText={(text) => setBookingData(prev => ({ ...prev, message: text }))}
          placeholderTextColor={Colors.text.tertiary}
        />
      </View>
    </View>
  );

  const renderStep3 = () => {
    const pricing = calculateTotal();
    
    return (
      <View style={styles.stepContent}>
        <Text style={styles.stepTitle}>Confirmar e pagar</Text>
        
        {/* Resumo do agendamento */}
        <View style={styles.summaryContainer}>
          <View style={styles.summarySection}>
            <Text style={styles.summaryTitle}>Resumo do agendamento</Text>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Friend:</Text>
              <Text style={styles.summaryValue}>{friend?.name}</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Data:</Text>
              <Text style={styles.summaryValue}>
                {new Date(bookingData.selectedDate).toLocaleDateString('pt-BR')}
              </Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Horário:</Text>
              <Text style={styles.summaryValue}>
                {bookingData.selectedTime} ({bookingData.duration}h)
              </Text>
            </View>
          </View>

          {/* Detalhamento do preço */}
          <View style={styles.pricingSection}>
            <Text style={styles.summaryTitle}>Detalhamento do preço</Text>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                R$ {friend?.pricePerHour}/hora × {bookingData.duration}h
              </Text>
              <Text style={styles.summaryValue}>R$ {pricing.basePrice.toFixed(2)}</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Taxa da plataforma</Text>
              <Text style={styles.summaryValue}>R$ {pricing.platformFee.toFixed(2)}</Text>
            </View>
            
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>R$ {pricing.total.toFixed(2)}</Text>
            </View>
          </View>

          {/* Método de pagamento (simulado) */}
          <View style={styles.paymentSection}>
            <Text style={styles.summaryTitle}>Método de pagamento</Text>
            <View style={styles.paymentMethod}>
              <MaterialCommunityIcons name="credit-card" size={24} color={Colors.primary.main} />
              <Text style={styles.paymentText}>Cartão de Crédito **** 1234</Text>
              <TouchableOpacity>
                <Text style={styles.changePaymentText}>Alterar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background.primary} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Agendar com {friend?.name}</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Indicador de passos */}
      {renderStepIndicator()}

      {/* Conteúdo */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerButtons}>
          {currentStep > 1 && (
            <Button
              title="Voltar"
              variant="secondary"
              onPress={handlePreviousStep}
              style={styles.backButtonFooter}
            />
          )}
          <Button
            title={currentStep === 3 ? 'Confirmar e Pagar' : 'Continuar'}
            onPress={currentStep === 3 ? handleConfirmBooking : handleNextStep}
            style={styles.continueButton}
          />
        </View>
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
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
  },
  placeholder: {
    width: 32,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.background.secondary,
    borderWidth: 2,
    borderColor: Colors.border.light,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleActive: {
    borderColor: Colors.primary.main,
    backgroundColor: Colors.primary.main,
  },
  stepCircleCompleted: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  stepNumber: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    fontWeight: Typography.fontWeight.bold,
  },
  stepNumberActive: {
    color: Colors.text.inverse,
  },
  stepLine: {
    width: 40,
    height: 2,
    backgroundColor: Colors.border.light,
    marginHorizontal: Spacing.sm,
  },
  stepLineCompleted: {
    backgroundColor: Colors.success,
  },
  content: {
    flex: 1,
  },
  stepContent: {
    padding: Spacing.md,
  },
  stepTitle: {
    ...Typography.styles.h2,
    color: Colors.text.primary,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  calendarContainer: {
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    marginBottom: Spacing.lg,
    ...Elevations[1],
  },
  timeSlotsContainer: {
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  timeSlots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  timeSlot: {
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.light,
    minWidth: 70,
    alignItems: 'center',
  },
  timeSlotSelected: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  timeSlotText: {
    ...Typography.styles.body2,
    color: Colors.text.primary,
  },
  timeSlotTextSelected: {
    color: Colors.text.inverse,
    fontWeight: Typography.fontWeight.medium,
  },
  durationsContainer: {
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  durationOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.background.secondary,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  durationOptionSelected: {
    backgroundColor: Colors.primary.light + '20',
    borderColor: Colors.primary.main,
  },
  durationInfo: {
    flex: 1,
  },
  durationLabel: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    fontWeight: Typography.fontWeight.medium,
  },
  durationLabelSelected: {
    color: Colors.primary.main,
  },
  durationPrice: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  durationPriceSelected: {
    color: Colors.primary.dark,
  },
  messageContainer: {
    marginTop: Spacing.lg,
  },
  messageInput: {
    backgroundColor: Colors.background.secondary,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border.light,
    ...Typography.styles.body1,
    color: Colors.text.primary,
    textAlignVertical: 'top',
  },
  summaryContainer: {
    gap: Spacing.lg,
  },
  summarySection: {
    backgroundColor: Colors.background.card,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    ...Elevations[1],
  },
  summaryTitle: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  summaryLabel: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  summaryValue: {
    ...Typography.styles.body2,
    color: Colors.text.primary,
    fontWeight: Typography.fontWeight.medium,
  },
  pricingSection: {
    backgroundColor: Colors.background.card,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    ...Elevations[1],
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
  },
  totalLabel: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    fontWeight: Typography.fontWeight.bold,
  },
  totalValue: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    fontWeight: Typography.fontWeight.bold,
  },
  paymentSection: {
    backgroundColor: Colors.background.card,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    ...Elevations[1],
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  paymentText: {
    ...Typography.styles.body2,
    color: Colors.text.primary,
    flex: 1,
  },
  changePaymentText: {
    ...Typography.styles.caption,
    color: Colors.primary.main,
    textDecorationLine: 'underline',
  },
  footer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
    backgroundColor: Colors.background.primary,
  },
  footerButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  backButtonFooter: {
    flex: 1,
  },
  continueButton: {
    flex: 2,
  },
});

export default BookingScreen;
