import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockUserProfile } from '../data/mockUserData';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Carregar usuário do AsyncStorage na inicialização
  useEffect(() => {
    loadUserFromStorage();
  }, []);

  const loadUserFromStorage = async () => {
    try {
      const storedUser = await AsyncStorage.getItem('@findafriend:user');
      const storedAuth = await AsyncStorage.getItem('@findafriend:isAuthenticated');
      
      if (storedUser && storedAuth === 'true') {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Erro ao carregar usuário:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email, password) => {
    setIsLoading(true);
    
    try {
      // Simular autenticação
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Verificar credenciais de teste
      if (email === 'admin@gmail.com' && password === 'admin') {
        // Login de teste bem-sucedido
        const authenticatedUser = {
          ...mockUserProfile,
          id: 'admin',
          name: 'Administrador',
          email: 'admin@gmail.com',
          userType: 'admin'
        };
        
        setUser(authenticatedUser);
        setIsAuthenticated(true);
        
        // Salvar no AsyncStorage
        await AsyncStorage.setItem('@findafriend:user', JSON.stringify(authenticatedUser));
        await AsyncStorage.setItem('@findafriend:isAuthenticated', 'true');
        
        return { success: true };
      }
      
      // Validação básica para outros emails (demo)
      const emailRegex = /\S+@\S+\.\S+/;
      if (!emailRegex.test(email)) {
        return { success: false, error: 'Email inválido' };
      }
      
      if (password.length < 4) {
        return { success: false, error: 'Senha deve ter pelo menos 4 caracteres' };
      }
      
      // Para outros usuários, simular login bem-sucedido
      const authenticatedUser = {
        ...mockUserProfile,
        email: email,
        name: email.split('@')[0]
      };
      
      setUser(authenticatedUser);
      setIsAuthenticated(true);
      
      // Salvar no AsyncStorage
      await AsyncStorage.setItem('@findafriend:user', JSON.stringify(authenticatedUser));
      await AsyncStorage.setItem('@findafriend:isAuthenticated', 'true');
      
      return { success: true };
    } catch (error) {
      console.error('Erro no login:', error);
      return { success: false, error: 'Erro ao fazer login' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    setIsLoading(true);
    
    try {
      // Simular cadastro
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simular usuário cadastrado
      const newUser = {
        ...mockUserProfile,
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone
      };
      
      setUser(newUser);
      setIsAuthenticated(true);
      
      // Salvar no AsyncStorage
      await AsyncStorage.setItem('@findafriend:user', JSON.stringify(newUser));
      await AsyncStorage.setItem('@findafriend:isAuthenticated', 'true');
      
      return { success: true };
    } catch (error) {
      console.error('Erro no cadastro:', error);
      return { success: false, error: 'Erro ao fazer cadastro' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      setIsAuthenticated(false);
      
      // Limpar AsyncStorage
      await AsyncStorage.removeItem('@findafriend:user');
      await AsyncStorage.removeItem('@findafriend:isAuthenticated');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  const updateUser = async (userData) => {
    try {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      
      // Atualizar no AsyncStorage
      await AsyncStorage.setItem('@findafriend:user', JSON.stringify(updatedUser));
      
      return { success: true };
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      return { success: false, error: 'Erro ao atualizar perfil' };
    }
  };

  const value = {
    user,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
