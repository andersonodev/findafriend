import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  SafeAreaView,
  ScrollView,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';

import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';
import { ServiceTypes } from '../types';

const MapFilters = ({ 
  visible, 
  onClose, 
  filters, 
  onFiltersChange,
  onApply,
  onClear 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const serviceTypeOptions = [
    { key: ServiceTypes.COMPANIONSHIP, label: 'Companhia', icon: 'people' },
    { key: ServiceTypes.ENTERTAINMENT, label: 'Entretenimento', icon: 'musical-notes' },
    { key: ServiceTypes.ACTIVITIES, label: 'Atividades', icon: 'fitness' },
    { key: ServiceTypes.CONVERSATION, label: 'Conversa', icon: 'chatbubble' },
    { key: ServiceTypes.GUIDANCE, label: 'Orientação', icon: 'compass' },
  ];

  const ratingOptions = [
    { value: 0, label: 'Qualquer avaliação' },
    { value: 3, label: '3+ estrelas' },
    { value: 4, label: '4+ estrelas' },
    { value: 4.5, label: '4.5+ estrelas' },
  ];

  const distanceOptions = [
    { value: 5, label: '5 km' },
    { value: 10, label: '10 km' },
    { value: 25, label: '25 km' },
    { value: 50, label: '50 km' },
    { value: 100, label: '100 km' },
  ];

  const updateFilter = (key, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const toggleServiceType = (serviceType) => {
    const currentTypes = localFilters.serviceTypes || [];
    const isSelected = currentTypes.includes(serviceType);
    
    const newTypes = isSelected
      ? currentTypes.filter(type => type !== serviceType)
      : [...currentTypes, serviceType];
    
    updateFilter('serviceTypes', newTypes);
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    onApply();
    onClose();
  };

  const handleClear = () => {
    const clearedFilters = {
      priceRange: [0, 500],
      serviceTypes: [],
      rating: 0,
      distance: 25,
      availability: 'all',
      instantBook: false,
      superhost: false,
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
    if (onClear) onClear();
  };

  const renderPriceRange = () => (
    <View style={styles.filterSection}>
      <Text style={styles.filterTitle}>Faixa de Preço</Text>
      <View style={styles.priceRangeContainer}>
        <Text style={styles.priceLabel}>
          R${localFilters.priceRange[0]} - R${localFilters.priceRange[1]}/hora
        </Text>
        <View style={styles.sliderContainer}>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={500}
            value={localFilters.priceRange[1]}
            onValueChange={(value) => updateFilter('priceRange', [localFilters.priceRange[0], Math.round(value)])}
            minimumTrackTintColor={Colors.primary.main}
            maximumTrackTintColor={Colors.border.medium}
            thumbStyle={styles.sliderThumb}
          />
        </View>
      </View>
    </View>
  );

  const renderServiceTypes = () => (
    <View style={styles.filterSection}>
      <Text style={styles.filterTitle}>Tipos de Serviço</Text>
      <View style={styles.serviceTypesContainer}>
        {serviceTypeOptions.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.serviceTypeChip,
              localFilters.serviceTypes?.includes(option.key) && styles.serviceTypeChipActive
            ]}
            onPress={() => toggleServiceType(option.key)}
          >
            <Ionicons
              name={option.icon}
              size={20}
              color={
                localFilters.serviceTypes?.includes(option.key)
                  ? Colors.text.white
                  : Colors.text.secondary
              }
            />
            <Text style={[
              styles.serviceTypeLabel,
              localFilters.serviceTypes?.includes(option.key) && styles.serviceTypeLabelActive
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderRating = () => (
    <View style={styles.filterSection}>
      <Text style={styles.filterTitle}>Avaliação Mínima</Text>
      <View style={styles.ratingContainer}>
        {ratingOptions.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.ratingOption,
              localFilters.rating === option.value && styles.ratingOptionActive
            ]}
            onPress={() => updateFilter('rating', option.value)}
          >
            <View style={styles.ratingContent}>
              {option.value > 0 && (
                <Ionicons name="star" size={16} color={Colors.accent.yellow} />
              )}
              <Text style={[
                styles.ratingLabel,
                localFilters.rating === option.value && styles.ratingLabelActive
              ]}>
                {option.label}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderDistance = () => (
    <View style={styles.filterSection}>
      <Text style={styles.filterTitle}>Distância Máxima</Text>
      <View style={styles.distanceContainer}>
        {distanceOptions.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.distanceOption,
              localFilters.distance === option.value && styles.distanceOptionActive
            ]}
            onPress={() => updateFilter('distance', option.value)}
          >
            <Text style={[
              styles.distanceLabel,
              localFilters.distance === option.value && styles.distanceLabelActive
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderSpecialFilters = () => (
    <View style={styles.filterSection}>
      <Text style={styles.filterTitle}>Filtros Especiais</Text>
      
      <View style={styles.switchContainer}>
        <View style={styles.switchRow}>
          <View>
            <Text style={styles.switchLabel}>Reserva Instantânea</Text>
            <Text style={styles.switchDescription}>Reservas que podem ser confirmadas imediatamente</Text>
          </View>
          <Switch
            value={localFilters.instantBook || false}
            onValueChange={(value) => updateFilter('instantBook', value)}
            trackColor={{ false: Colors.border.medium, true: Colors.primary.light }}
            thumbColor={localFilters.instantBook ? Colors.primary.main : Colors.text.secondary}
          />
        </View>
      </View>

      <View style={styles.switchContainer}>
        <View style={styles.switchRow}>
          <View>
            <Text style={styles.switchLabel}>Superhosts</Text>
            <Text style={styles.switchDescription}>Friends com avaliações excepcionais</Text>
          </View>
          <Switch
            value={localFilters.superhost || false}
            onValueChange={(value) => updateFilter('superhost', value)}
            trackColor={{ false: Colors.border.medium, true: Colors.primary.light }}
            thumbColor={localFilters.superhost ? Colors.primary.main : Colors.text.secondary}
          />
        </View>
      </View>
    </View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={Colors.text.primary} />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>Filtros</Text>
          
          <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
            <Text style={styles.clearButtonText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {renderPriceRange()}
          {renderServiceTypes()}
          {renderRating()}
          {renderDistance()}
          {renderSpecialFilters()}
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
            <Text style={styles.applyButtonText}>
              Aplicar Filtros ({localFilters.serviceTypes?.length || 0})
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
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
  closeButton: {
    padding: Spacing.xs,
  },
  headerTitle: {
    ...Typography.styles.h3,
    color: Colors.text.primary,
  },
  clearButton: {
    padding: Spacing.xs,
  },
  clearButtonText: {
    ...Typography.styles.body2,
    color: Colors.primary.main,
    fontWeight: Typography.fontWeight.medium,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  filterSection: {
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  filterTitle: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  priceRangeContainer: {
    marginTop: Spacing.sm,
  },
  priceLabel: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  sliderContainer: {
    paddingHorizontal: Spacing.sm,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderThumb: {
    backgroundColor: Colors.primary.main,
    width: 20,
    height: 20,
  },
  serviceTypesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  serviceTypeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border.medium,
    backgroundColor: Colors.background.secondary,
  },
  serviceTypeChipActive: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  serviceTypeLabel: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginLeft: Spacing.xs,
  },
  serviceTypeLabelActive: {
    color: Colors.text.white,
  },
  ratingContainer: {
    gap: Spacing.sm,
  },
  ratingOption: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.medium,
    backgroundColor: Colors.background.secondary,
  },
  ratingOptionActive: {
    backgroundColor: Colors.primary.light,
    borderColor: Colors.primary.main,
  },
  ratingContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingLabel: {
    ...Typography.styles.body2,
    color: Colors.text.primary,
    marginLeft: Spacing.xs,
  },
  ratingLabelActive: {
    color: Colors.primary.main,
    fontWeight: Typography.fontWeight.medium,
  },
  distanceContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  distanceOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border.medium,
    backgroundColor: Colors.background.secondary,
  },
  distanceOptionActive: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  distanceLabel: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  distanceLabelActive: {
    color: Colors.text.white,
  },
  switchContainer: {
    marginBottom: Spacing.md,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  switchLabel: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  switchDescription: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  footer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
  },
  applyButton: {
    backgroundColor: Colors.primary.main,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  applyButtonText: {
    ...Typography.styles.body1,
    color: Colors.text.white,
    fontWeight: Typography.fontWeight.bold,
  },
});

export default MapFilters;
