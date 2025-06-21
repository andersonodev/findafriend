import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Elevations, Spacing, BorderRadius, Typography } from '../constants/Design';
import Button from './Button';

const SearchBar = ({ onSearch, style }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchData, setSearchData] = useState({
    location: '',
    date: '',
    friendType: '',
  });

  const handleSearch = () => {
    onSearch(searchData);
    setModalVisible(false);
  };

  const SearchButton = ({ icon, title, subtitle, onPress }) => (
    <TouchableOpacity style={styles.searchButton} onPress={onPress}>
      <View style={styles.searchButtonContent}>
        <Ionicons name={icon} size={20} color={Colors.text.secondary} />
        <View style={styles.searchButtonText}>
          <Text style={styles.searchButtonTitle}>{title}</Text>
          {subtitle && <Text style={styles.searchButtonSubtitle}>{subtitle}</Text>}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      {/* Barra de busca compacta */}
      <TouchableOpacity
        style={[styles.compactSearchBar, style]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.8}
      >
        <View style={styles.compactContent}>
          <Ionicons name="search" size={20} color={Colors.text.secondary} />
          <View style={styles.compactText}>
            <Text style={styles.compactTitle}>Onde você quer encontrar?</Text>
            <Text style={styles.compactSubtitle}>
              Qualquer lugar • Qualquer data • Adicionar filtros
            </Text>
          </View>
        </View>
        <View style={styles.filterButton}>
          <MaterialCommunityIcons name="tune" size={18} color={Colors.text.inverse} />
        </View>
      </TouchableOpacity>

      {/* Modal de busca expandida */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          {/* Header do modal */}
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={24} color={Colors.text.primary} />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Encontrar Friends</Text>
            <View style={styles.placeholder} />
          </View>

          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            {/* Seção Onde */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Onde</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="location-outline" size={20} color={Colors.text.secondary} />
                <TextInput
                  style={styles.textInput}
                  placeholder="Procurar por cidade ou região"
                  value={searchData.location}
                  onChangeText={(text) => setSearchData({...searchData, location: text})}
                  placeholderTextColor={Colors.text.tertiary}
                />
              </View>
            </View>

            {/* Seção Quando */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Quando</Text>
              <SearchButton
                icon="calendar-outline"
                title="Adicionar datas"
                subtitle="Quando você precisa de companhia?"
                onPress={() => {}}
              />
            </View>

            {/* Seção Que tipo de Friend */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Que tipo de Friend</Text>
              <SearchButton
                icon="people-outline"
                title="Adicionar interesses"
                subtitle="Música, aventuras, conversas..."
                onPress={() => {}}
              />
            </View>

            {/* Filtros rápidos */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Filtros rápidos</Text>
              <View style={styles.quickFilters}>
                {['Verificados', 'Online agora', 'Próximos a mim', 'Avaliação 4.8+'].map((filter) => (
                  <TouchableOpacity key={filter} style={styles.quickFilterChip}>
                    <Text style={styles.quickFilterText}>{filter}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          {/* Footer com botões */}
          <View style={styles.modalFooter}>
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => setSearchData({ location: '', date: '', friendType: '' })}
            >
              <Text style={styles.clearButtonText}>Limpar tudo</Text>
            </TouchableOpacity>
            <Button
              title="Buscar"
              onPress={handleSearch}
              style={styles.searchButtonMain}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  // Barra de busca compacta
  compactSearchBar: {
    backgroundColor: Colors.background.card,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.sm,
    ...Elevations[2],
  },
  compactContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  compactText: {
    marginLeft: Spacing.sm,
    flex: 1,
  },
  compactTitle: {
    ...Typography.styles.label,
    color: Colors.text.primary,
  },
  compactSubtitle: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  filterButton: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Modal
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  modalHeader: {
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
  modalTitle: {
    ...Typography.styles.h3,
    color: Colors.text.primary,
  },
  placeholder: {
    width: 32,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },

  // Seções
  section: {
    marginVertical: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.styles.h4,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },

  // Input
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
  textInput: {
    flex: 1,
    marginLeft: Spacing.sm,
    ...Typography.styles.body1,
    color: Colors.text.primary,
  },

  // Botões de busca
  searchButton: {
    backgroundColor: Colors.background.secondary,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  searchButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  searchButtonText: {
    marginLeft: Spacing.sm,
    flex: 1,
  },
  searchButtonTitle: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
  },
  searchButtonSubtitle: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    marginTop: 2,
  },

  // Filtros rápidos
  quickFilters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  quickFilterChip: {
    backgroundColor: Colors.background.secondary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  quickFilterText: {
    ...Typography.styles.caption,
    color: Colors.text.primary,
  },

  // Footer
  modalFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
    backgroundColor: Colors.background.primary,
  },
  clearButton: {
    paddingVertical: Spacing.sm,
  },
  clearButtonText: {
    ...Typography.styles.button,
    color: Colors.text.secondary,
    textDecorationLine: 'underline',
  },
  searchButtonMain: {
    minWidth: 120,
  },
});

export default SearchBar;
