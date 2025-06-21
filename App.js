import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import 'react-native-gesture-handler';

import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import BookingsScreen from './src/screens/BookingsScreen';
import ChatScreen from './src/screens/ChatScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import FriendProfileScreen from './src/screens/FriendProfileScreen';
import BookingScreen from './src/screens/BookingScreen';
import ExploreMapScreen from './src/screens/InteractiveMapScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import SuccessScreen from './src/screens/SuccessScreen';
import FiltersScreen from './src/screens/FiltersScreen';
import CustomTabBar from './src/components/CustomTabBar';
import { Colors, Typography } from './src/constants/Design';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Navegação por tabs principal
const MainTabs = () => (
  <Tab.Navigator
    tabBar={(props) => <CustomTabBar {...props} />}
    screenOptions={{
      headerShown: false,
    }}
  >
    <Tab.Screen 
      name="Dashboard" 
      component={DashboardScreen}
      options={{
        title: 'Explorar',
      }}
    />
    <Tab.Screen 
      name="ExploreMap" 
      component={ExploreMapScreen}
      options={{
        title: 'Mapa',
      }}
    />
    <Tab.Screen 
      name="Bookings" 
      component={BookingsScreen}
      options={{
        title: 'Favoritos',
      }}
    />
    <Tab.Screen 
      name="Chat" 
      component={ChatScreen}
      options={{
        title: 'Mensagens',
      }}
    />
    <Tab.Screen 
      name="Profile" 
      component={ProfileScreen}
      options={{
        title: 'Perfil',
      }}
    />
  </Tab.Navigator>
);

// Stack Navigator para as telas de autenticação
const AuthStack = () => (
  <Stack.Navigator
    initialRouteName="Login"
    screenOptions={{
      headerShown: false,
      gestureEnabled: true,
      gestureDirection: 'horizontal',
    }}
  >
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

// Stack Navigator principal após autenticação
const MainStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      gestureEnabled: true,
      gestureDirection: 'horizontal',
    }}
  >
    <Stack.Screen name="MainTabs" component={MainTabs} />
    <Stack.Screen 
      name="FriendProfile" 
      component={FriendProfileScreen}
      options={{
        headerShown: true,
        title: 'Perfil do Friend',
        headerStyle: {
          backgroundColor: Colors.background.primary,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border.light,
        },
        headerTitleStyle: {
          ...Typography.styles.h4,
          color: Colors.text.primary,
        },
        headerTintColor: Colors.primary.main,
      }}
    />
    <Stack.Screen 
      name="Booking" 
      component={BookingScreen}
      options={{
        headerShown: true,
        title: 'Agendamento',
        headerStyle: {
          backgroundColor: Colors.background.primary,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border.light,
        },
        headerTitleStyle: {
          ...Typography.styles.h4,
          color: Colors.text.primary,
        },
        headerTintColor: Colors.primary.main,
      }}
    />
    <Stack.Screen 
      name="ExploreMap" 
      component={ExploreMapScreen}
      options={{
        headerShown: true,
        title: 'Mapa',
        headerStyle: {
          backgroundColor: Colors.background.primary,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border.light,
        },
        headerTitleStyle: {
          ...Typography.styles.h4,
          color: Colors.text.primary,
        },
        headerTintColor: Colors.primary.main,
      }}
    />
    <Stack.Screen 
      name="Payment" 
      component={PaymentScreen}
      options={{
        headerShown: true,
        title: 'Pagamento',
        headerStyle: {
          backgroundColor: Colors.background.primary,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border.light,
        },
        headerTitleStyle: {
          ...Typography.styles.h4,
          color: Colors.text.primary,
        },
        headerTintColor: Colors.primary.main,
      }}
    />
    <Stack.Screen 
      name="Success" 
      component={SuccessScreen}
      options={{
        headerShown: true,
        title: 'Sucesso',
        headerStyle: {
          backgroundColor: Colors.background.primary,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border.light,
        },
        headerTitleStyle: {
          ...Typography.styles.h4,
          color: Colors.text.primary,
        },
        headerTintColor: Colors.primary.main,
      }}
    />
    <Stack.Screen 
      name="Filters" 
      component={FiltersScreen}
      options={{
        headerShown: true,
        title: 'Filtros',
        headerStyle: {
          backgroundColor: Colors.background.primary,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: Colors.border.light,
        },
        headerTitleStyle: {
          ...Typography.styles.h4,
          color: Colors.text.primary,
        },
        headerTintColor: Colors.primary.main,
      }}
    />
  </Stack.Navigator>
);

// Componente que gerencia a navegação baseada no estado de autenticação
const AppNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    // Aqui você pode adicionar uma tela de loading
    return null;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
    </AuthProvider>
  );
}
