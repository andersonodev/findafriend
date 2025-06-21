import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography } from '../constants/Design';

// Dados das categorias de interesse
const categories = [
  { id: 'all', name: 'Todos', icon: 'apps', type: 'MaterialCommunityIcons' },
  { id: 'music', name: 'Música', icon: 'music', type: 'MaterialCommunityIcons' },
  { id: 'adventure', name: 'Aventuras', icon: 'hiking', type: 'MaterialCommunityIcons' },
  { id: 'coffee', name: 'Café & Conversa', icon: 'coffee', type: 'MaterialCommunityIcons' },
  { id: 'pets', name: 'Pet-Friendly', icon: 'paw', type: 'MaterialCommunityIcons' },
  { id: 'arts', name: 'Artes', icon: 'palette', type: 'MaterialCommunityIcons' },
  { id: 'sports', name: 'Esportes', icon: 'basketball', type: 'MaterialCommunityIcons' },
  { id: 'food', name: 'Gastronomia', icon: 'food', type: 'MaterialCommunityIcons' },
  { id: 'movies', name: 'Cinema', icon: 'movie', type: 'MaterialCommunityIcons' },
  { id: 'books', name: 'Leitura', icon: 'book', type: 'MaterialCommunityIcons' },
  { id: 'games', name: 'Jogos', icon: 'controller-classic', type: 'MaterialCommunityIcons' },
  { id: 'travel', name: 'Viagens', icon: 'airplane', type: 'MaterialCommunityIcons' },
  { id: 'wellness', name: 'Bem-estar', icon: 'spa', type: 'MaterialCommunityIcons' },
  { id: 'tech', name: 'Tecnologia', icon: 'laptop', type: 'MaterialCommunityIcons' },
];

const CategoryCarousel = ({ onCategorySelect, selectedCategory = 'all', style }) => {
  const [activeCategory, setActiveCategory] = useState(selectedCategory);

  const handleCategoryPress = (categoryId) => {
    setActiveCategory(categoryId);
    onCategorySelect(categoryId);
  };

  const renderIcon = (item) => {
    const IconComponent = item.type === 'MaterialCommunityIcons' 
      ? MaterialCommunityIcons 
      : Ionicons;
    
    return (
      <IconComponent
        name={item.icon}
        size={24}
        color={activeCategory === item.id ? Colors.primary.main : Colors.text.secondary}
      />
    );
  };

  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
        nestedScrollEnabled={true}
        scrollEventThrottle={16}
      >
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          
          return (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryItem,
                isActive && styles.categoryItemActive
              ]}
              onPress={() => handleCategoryPress(category.id)}
              activeOpacity={0.7}
            >
              <View style={[
                styles.iconContainer,
                isActive && styles.iconContainerActive
              ]}>
                {renderIcon(category)}
              </View>
              <Text style={[
                styles.categoryText,
                isActive && styles.categoryTextActive
              ]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: Spacing.sm,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
  },
  categoryItem: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 80,
    paddingVertical: Spacing.sm,
  },
  categoryItemActive: {
    // Estilo ativo será aplicado individualmente aos elementos filhos
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border.light,
  },
  iconContainerActive: {
    backgroundColor: Colors.primary.light + '20', // 20% opacity
    borderColor: Colors.primary.main,
  },
  categoryText: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    textAlign: 'center',
    maxWidth: 70,
  },
  categoryTextActive: {
    color: Colors.primary.main,
    fontWeight: Typography.fontWeight.medium,
  },
});

export default CategoryCarousel;
