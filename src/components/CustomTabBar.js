import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Elevations } from '../constants/Design';

const CustomTabBar = ({ state, descriptors, navigation }) => {
  const tabs = [
    { name: 'Dashboard', icon: 'search', label: 'Explorar' },
    { name: 'ExploreMap', icon: 'map-outline', label: 'Mapa' },
    { name: 'Bookings', icon: 'heart-outline', label: 'Favoritos' },
    { name: 'Chat', icon: 'chatbubble-outline', label: 'Mensagens' },
    { name: 'Profile', icon: 'person-outline', label: 'Perfil' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab, index) => {
          const isFocused = state.index === index;
          
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: state.routes[index].key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(tab.name);
            }
          };

          return (
            <TouchableOpacity
              key={tab.name}
              style={styles.tabItem}
              onPress={onPress}
              activeOpacity={0.7}
            >
              <View style={[styles.iconContainer, isFocused && styles.iconContainerActive]}>
                <Ionicons
                  name={isFocused ? tab.icon.replace('-outline', '') : tab.icon}
                  size={24}
                  color={isFocused ? Colors.primary.main : Colors.text.secondary}
                />
              </View>
              <Text style={[
                styles.tabLabel,
                isFocused && styles.tabLabelActive
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background.primary,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: Colors.border.light,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    ...Elevations[3],
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
  },
  iconContainer: {
    marginBottom: 2,
  },
  iconContainerActive: {
    // Pode adicionar animações aqui no futuro
  },
  tabLabel: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
    fontSize: 10,
  },
  tabLabelActive: {
    color: Colors.primary.main,
    fontWeight: Typography.fontWeight.medium,
  },
});

export default CustomTabBar;
