import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/Design';

export default function ProfileScreen() {
  const menuItems = [
    {
      id: 'account',
      title: 'Minha Conta',
      icon: 'person-outline',
      subtitle: 'Informações pessoais',
    },
    {
      id: 'payments',
      title: 'Pagamentos',
      icon: 'card-outline',
      subtitle: 'Métodos de pagamento',
    },
    {
      id: 'notifications',
      title: 'Notificações',
      icon: 'notifications-outline',
      subtitle: 'Configurações de notificação',
    },
    {
      id: 'privacy',
      title: 'Privacidade',
      icon: 'shield-outline',
      subtitle: 'Configurações de privacidade',
    },
    {
      id: 'help',
      title: 'Ajuda',
      icon: 'help-circle-outline',
      subtitle: 'FAQ e suporte',
    },
    {
      id: 'about',
      title: 'Sobre',
      icon: 'information-circle-outline',
      subtitle: 'Sobre o FindAFriend',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        {/* Header com perfil */}
        <View style={styles.profileHeader}>
          <LinearGradient
            colors={Colors.primary.gradient}
            style={styles.profileGradient}
          >
            <View style={styles.profileInfo}>
              <View style={styles.avatarContainer}>
                <Ionicons name="person" size={40} color={Colors.text.inverse} />
              </View>
              <Text style={styles.profileName}>Usuário Demo</Text>
              <Text style={styles.profileEmail}>usuario@findafriend.com</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Menu de opções */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.menuItem}>
              <View style={styles.menuIconContainer}>
                <Ionicons name={item.icon} size={24} color={Colors.primary.main} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.text.tertiary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Botão de logout */}
        <View style={styles.logoutSection}>
          <TouchableOpacity style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={24} color={Colors.error.main} />
            <Text style={styles.logoutText}>Sair</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>FindAFriend v1.0.0</Text>
          <Text style={styles.footerSubtext}>Conectando pessoas, criando experiências</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.primary,
  },
  content: {
    flex: 1,
  },
  profileHeader: {
    marginBottom: Spacing.lg,
  },
  profileGradient: {
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.screen,
  },
  profileInfo: {
    alignItems: 'center',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  profileName: {
    ...Typography.styles.h2,
    color: Colors.text.inverse,
    marginBottom: Spacing.xs,
  },
  profileEmail: {
    ...Typography.styles.body2,
    color: Colors.text.inverse,
    opacity: 0.8,
  },
  menuSection: {
    paddingHorizontal: Spacing.screen,
    marginBottom: Spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.light,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    ...Typography.styles.body1,
    color: Colors.text.primary,
    marginBottom: 2,
  },
  menuSubtitle: {
    ...Typography.styles.caption,
    color: Colors.text.secondary,
  },
  logoutSection: {
    paddingHorizontal: Spacing.screen,
    marginBottom: Spacing.lg,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.error.main,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.error.background,
  },
  logoutText: {
    ...Typography.styles.button,
    color: Colors.error.main,
    marginLeft: Spacing.sm,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.screen,
  },
  footerText: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    marginBottom: Spacing.xs,
  },
  footerSubtext: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    fontStyle: 'italic',
  },
});
