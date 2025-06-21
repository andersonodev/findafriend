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
  Switch,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';

import Button from '../components/Button';
import { Colors, Elevations } from '../constants/Colors';
import { Layout, Spacing, BorderRadius, Typography } from '../constants/Layout';

const FiltersScreen = ({ navigation, route }) => {
  const { onApplyFilters } = route?.params || {};
  
  const [filters, setFilters] = useState({
    location: '',
    priceRange: [20, 200],
    radius: 10,
    gender: 'all',
    ageRange: [18, 65],
    interests: [],
    isVerified: false,
    isOnline: false,
    languages: [],
    availability: 'any',
  });

  const interests = [
    'Música', 'Aventuras', 'Café & Conversa', 'Pet-Friendly', 'Artes',
    'Esportes', 'Gastronomia', 'Cinema', 'Leitura', 'Jogos',
    'Viagens', 'Bem-estar', 'Tecnologia', 'Fotografia', 'Dança',
  ];

  const languages = [
    'Português', 'Inglês', 'Espanhol', 'Francês', 'Italiano', 'Alemão'
  ];

  const handleInterestToggle = (interest) => {
    setFilters(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleLanguageToggle = (language) => {
    setFilters(prev => ({
      ...prev,
      languages: prev.languages.includes(language)
        ? prev.languages.filter(l => l !== language)
        : [...prev.languages, language]
    }));
  };

  const handleClearAll = () => {
    setFilters({
      location: '',
      priceRange: [20, 200],
      radius: 10,
      gender: 'all',
      ageRange: [18, 65],
      interests: [],
      isVerified: false,
      isOnline: false,
      languages: [],
      availability: 'any',
    });
  };

  const handleApplyFilters = () => {
    onApplyFilters && onApplyFilters(filters);
    navigation.goBack();
  };

  const renderSection = (title, children) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );

  const renderChipGroup = (items, selectedItems, onToggle) => (
    <View style={styles.chipContainer}>
      {items.map((item) => {
        const isSelected = selectedItems.includes(item);
        return (
          <TouchableOpacity
            key={item}
            style={[styles.chip, isSelected && styles.chipSelected]}
            onPress={() => onToggle(item)}
          >
            <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
              {item}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background.primary} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.closeButton}
        >
          <Ionicons name="close" size={24} color={Colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filtros</Text>
        <TouchableOpacity onPress={handleClearAll}>
          <Text style={styles.clearAllText}>Limpar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Localização */}
        {renderSection('Localização', (
          <View>
            <View style={styles.inputContainer}>
              <Ionicons name="location-outline" size={20} color={Colors.text.secondary} />
              <TextInput
                style={styles.input}
                placeholder="Cidade ou região"
                value={filters.location}
                onChangeText={(text) => setFilters(prev => ({ ...prev, location: text }))}
                placeholderTextColor={Colors.text.tertiary}
              />
            </View>
            
            <View style={styles.sliderContainer}>
              <Text style={styles.sliderLabel}>
                Raio: {filters.radius} km
              </Text>
              <Slider
                style={styles.slider}
                minimumValue={1}
                maximumValue={50}
                value={filters.radius}
                onValueChange={(value) => setFilters(prev => ({ ...prev, radius: Math.round(value) }))}
                minimumTrackTintColor={Colors.primary.main}
                maximumTrackTintColor={Colors.neutral[300]}
                thumbStyle={styles.sliderThumb}
              />
            </View>
          </View>
        ))}

        {/* Faixa de Preço */}
        {renderSection('Faixa de Preço (por hora)', (
          <View style={styles.priceRangeContainer}>
            <View style={styles.priceLabels}>
              <Text style={styles.priceLabel}>R$ {filters.priceRange[0]}</Text>
              <Text style={styles.priceLabel}>R$ {filters.priceRange[1]}</Text>
            </View>
            {/* Implementar range slider aqui */}
            <View style={styles.sliderPlaceholder}>
              <Text style={styles.sliderPlaceholderText}>
                R$ {filters.priceRange[0]} - R$ {filters.priceRange[1]}
              </Text>
            </View>
          </View>
        ))}

        {/* Gênero */}
        {renderSection('Gênero', (
          <View style={styles.genderContainer}>
            {['all', 'male', 'female', 'non-binary'].map((gender) => (
              <TouchableOpacity
                key={gender}
                style={[
                  styles.genderOption,
                  filters.gender === gender && styles.genderOptionSelected
                ]}
                onPress={() => setFilters(prev => ({ ...prev, gender }))}
              >
                <Text style={[
                  styles.genderText,
                  filters.gender === gender && styles.genderTextSelected
                ]}>
                  {gender === 'all' ? 'Todos' : 
                   gender === 'male' ? 'Masculino' :
                   gender === 'female' ? 'Feminino' : 'Não-binário'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}

        {/* Faixa Etária */}
        {renderSection('Faixa Etária', (
          <View style={styles.ageRangeContainer}>
            <Text style={styles.ageRangeText}>
              {filters.ageRange[0]} - {filters.ageRange[1]} anos
            </Text>
            {/* Implementar age range slider aqui */}
          </View>
        ))}

        {/* Interesses */}
        {renderSection('Interesses', 
          renderChipGroup(interests, filters.interests, handleInterestToggle)
        )}

        {/* Idiomas */}
        {renderSection('Idiomas', 
          renderChipGroup(languages, filters.languages, handleLanguageToggle)
        )}

        {/* Opções Especiais */}
        {renderSection('Opções Especiais', (
          <View style={styles.switchContainer}>
            <View style={styles.switchRow}>
              <View style={styles.switchInfo}>
                <MaterialCommunityIcons 
                  name="check-decagram" 
                  size={24} 
                  color={Colors.success} 
                />
                <Text style={styles.switchLabel}>Apenas verificados</Text>
              </View>
              <Switch
                value={filters.isVerified}
                onValueChange={(value) => setFilters(prev => ({ ...prev, isVerified: value }))}
                trackColor={{ false: Colors.neutral[300], true: Colors.primary.light }}
                thumbColor={filters.isVerified ? Colors.primary.main : Colors.neutral[100]}
              />
            </View>

            <View style={styles.switchRow}>
              <View style={styles.switchInfo}>
                <View style={[styles.onlineDot, { backgroundColor: Colors.success }]} />
                <Text style={styles.switchLabel}>Apenas online agora</Text>
              </View>
              <Switch
                value={filters.isOnline}
                onValueChange={(value) => setFilters(prev => ({ ...prev, isOnline: value }))}
                trackColor={{ false: Colors.neutral[300], true: Colors.primary.light }}
                thumbColor={filters.isOnline ? Colors.primary.main : Colors.neutral[100]}
              />
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.resultsText}>
          Mostrando resultados para seus filtros
        </Text>
        <Button
          title="Aplicar Filtros"
          onPress={handleApplyFilters}
          style={styles.applyButton}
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
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.styles.h3,
    color: Colors.text.primary,
  },
  clearAllText: {
    ...Typography.styles.button,
    color: Colors.text.secondary,
    textDecorationLine: 'underline',
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  section: {
    marginVertical: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  input: {
    flex: 1,
    marginLeft: Spacing.sm,
    ...Typography.styles.body1,
    color: Colors.text.primary,
  },
  sliderContainer: {
    marginTop: Spacing.md,
  },
  sliderLabel: {
    ...Typography.styles.label,
    color: Colors.text.secondary,
    marginBottom: Spacing.sm,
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
  priceRangeContainer: {
    // Implementar componente de range slider personalizado
  },
  priceLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  priceLabel: {
    ...Typography.styles.label,
    color: Colors.text.primary,
  },
  sliderPlaceholder: {
    backgroundColor: Colors.background.secondary,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  sliderPlaceholderText: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
  },
  genderContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  genderOption: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.background.secondary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.light,
    alignItems: 'center',
  },
  genderOptionSelected: {
    backgroundColor: Colors.primary.light + '20',
    borderColor: Colors.primary.main,
  },
  genderText: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
  },
  genderTextSelected: {
    color: Colors.primary.main,
    fontWeight: Typography.fontWeight.medium,
  },
  ageRangeContainer: {
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.background.secondary,
    borderRadius: BorderRadius.md,
  },
  ageRangeText: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chip: {
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  chipSelected: {
    backgroundColor: Colors.primary.light + '20',
    borderColor: Colors.primary.main,
  },
  chipText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  chipTextSelected: {
    color: Colors.primary.main,
    fontWeight: Typography.fontWeight.medium,
  },
  switchContainer: {
    gap: Spacing.md,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  switchInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  switchLabel: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    marginLeft: Spacing.sm,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  footer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
    backgroundColor: Colors.background.primary,
  },
  resultsText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  applyButton: {
    // Button já tem seus próprios estilos
  },
});

export default FiltersScreen;
