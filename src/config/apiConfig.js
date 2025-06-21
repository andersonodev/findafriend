// Configurações da API do Google Maps
// IMPORTANTE: Substitua pelas suas chaves reais antes de fazer deploy

export const GOOGLE_MAPS_CONFIG = {
  // Obtenha sua chave em: https://console.cloud.google.com/
  API_KEY: 'AIzaSyCfm8vcaUSpJHKQ2PLt4vUfTiz-ZlBXWnA',
  
  // Chave para Places API (pode ser a mesma)
  PLACES_API_KEY: 'AIzaSyCfm8vcaUSpJHKQ2PLt4vUfTiz-ZlBXWnA',
  
  // Configurações regionais
  LANGUAGE: 'pt-BR',
  REGION: 'br',
  
  // Configurações padrão
  DEFAULT_LOCATION: {
    latitude: -23.5505,
    longitude: -46.6333,
    city: 'São Paulo',
    state: 'SP',
    country: 'Brasil'
  },
  
  // Configurações de busca
  DEFAULT_RADIUS: 25, // km
  MAX_RADIUS: 100, // km
  MIN_RADIUS: 5, // km
};

// Configurações do Firebase
export const FIREBASE_CONFIG = {
  // Substitua pela sua configuração do Firebase
  API_KEY: 'YOUR_FIREBASE_API_KEY',
  AUTH_DOMAIN: 'your-project.firebaseapp.com',
  PROJECT_ID: 'your-project-id',
  STORAGE_BUCKET: 'your-project.appspot.com',
  MESSAGING_SENDER_ID: '123456789',
  APP_ID: 'your-app-id',
  
  // Configurações de mensagens
  VAPID_KEY: 'YOUR_VAPID_KEY',
};

// Configurações da API do Backend
export const BACKEND_CONFIG = {
  // URL base do seu backend
  BASE_URL: __DEV__ 
    ? 'http://localhost:3000/api' // Desenvolvimento
    : 'https://your-api.com/api', // Produção
  
  // Timeout para requisições
  TIMEOUT: 30000, // 30 segundos
  
  // Chaves de API para serviços externos
  STRIPE_PUBLISHABLE_KEY: 'pk_test_YOUR_STRIPE_KEY',
  MERCADO_PAGO_PUBLIC_KEY: 'TEST-YOUR-MP-KEY',
};

// Configurações de verificação
export const VERIFICATION_CONFIG = {
  // Serviços de verificação de identidade
  PERSONA_TEMPLATE_ID: 'YOUR_PERSONA_TEMPLATE_ID',
  ONFIDO_API_KEY: 'YOUR_ONFIDO_API_KEY',
  
  // Tipos de documentos aceitos
  ACCEPTED_DOCUMENTS: ['RG', 'CPF', 'CNH', 'PASSPORT'],
  
  // Configurações de verificação facial
  FACE_VERIFICATION_ENABLED: true,
  BACKGROUND_CHECK_ENABLED: true,
};

// Configurações de segurança
export const SECURITY_CONFIG = {
  // JWT
  JWT_EXPIRY: '7d',
  
  // Criptografia
  ENCRYPTION_KEY: 'YOUR_ENCRYPTION_KEY',
  
  // Rate limiting
  API_RATE_LIMIT: 100, // requests per minute
  
  // Configurações de sessão
  SESSION_TIMEOUT: 24 * 60 * 60 * 1000, // 24 horas
};

// Configurações de pagamentos
export const PAYMENT_CONFIG = {
  // Comissões da plataforma
  PLATFORM_COMMISSION: 0.15, // 15%
  
  // Limites de pagamento
  MIN_PAYMENT: 50, // R$ 50
  MAX_PAYMENT: 5000, // R$ 5000
  
  // Moedas aceitas
  SUPPORTED_CURRENCIES: ['BRL'],
  
  // Configurações de payout
  PAYOUT_SCHEDULE: 'weekly', // weekly, daily, monthly
  MIN_PAYOUT: 100, // R$ 100
};

// Validação de configuração
export const validateConfig = () => {
  const errors = [];
  
  if (GOOGLE_MAPS_CONFIG.API_KEY === 'YOUR_GOOGLE_MAPS_API_KEY') {
    errors.push('Google Maps API key não configurada');
  }
  
  if (FIREBASE_CONFIG.API_KEY === 'YOUR_FIREBASE_API_KEY') {
    errors.push('Firebase API key não configurada');
  }
  
  if (BACKEND_CONFIG.BASE_URL.includes('your-api.com')) {
    errors.push('URL do backend não configurada para produção');
  }
  
  if (errors.length > 0) {
    console.warn('Configurações pendentes:', errors);
    return { isValid: false, errors };
  }
  
  return { isValid: true, errors: [] };
};

// Configurações por ambiente
export const getConfigForEnvironment = () => {
  const isDev = __DEV__;
  
  return {
    ...GOOGLE_MAPS_CONFIG,
    ...FIREBASE_CONFIG,
    ...BACKEND_CONFIG,
    ...VERIFICATION_CONFIG,
    ...SECURITY_CONFIG,
    ...PAYMENT_CONFIG,
    
    // Sobrescrever configurações específicas para desenvolvimento
    ...(isDev && {
      BASE_URL: 'http://localhost:3000/api',
      STRIPE_PUBLISHABLE_KEY: 'pk_test_YOUR_STRIPE_TEST_KEY',
      MERCADO_PAGO_PUBLIC_KEY: 'TEST-YOUR-MP-TEST-KEY',
      BACKGROUND_CHECK_ENABLED: false,
    })
  };
};
