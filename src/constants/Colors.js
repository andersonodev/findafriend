// Sistema de cores inspirado no Airbnb para Find a Friend
export const Colors = {
  // Cores principais (Find a Friend)
  primary: {
    main: '#FF385C', // Rosa principal (inspirado no Airbnb)
    light: '#FF8A9B',
    dark: '#D90429',
    gradient: ['#FF6B8A', '#4ECDC4'], // Gradiente original mantido
  },
  
  secondary: {
    main: '#4ECDC4', // Turquesa
    light: '#7DDED8',
    dark: '#3BA99C',
  },
  
  // Tons neutros (Airbnb-like)
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
    black: '#000000',
    white: '#FFFFFF',
  },
  
  // Estados
  success: '#00A699', // Verde Airbnb
  warning: '#FFC107',
  error: '#FF5722',
  info: '#2196F3',
  
  // Backgrounds
  background: {
    primary: '#FFFFFF',
    secondary: '#FAFAFA',
    tertiary: '#F5F5F5',
    card: '#FFFFFF',
    modal: 'rgba(0, 0, 0, 0.5)',
  },
  
  // Texto
  text: {
    primary: '#212121',
    secondary: '#616161',
    tertiary: '#9E9E9E',
    inverse: '#FFFFFF',
    link: '#FF385C',
  },
  
  // Bordas
  border: {
    light: '#E0E0E0',
    medium: '#BDBDBD',
    dark: '#757575',
  },
  
  // Sombras
  shadow: {
    color: '#000000',
    opacity: 0.1,
  },
};

// Gradientes temáticos
export const Gradients = {
  primary: ['#FF6B8A', '#4ECDC4'],
  warm: ['#FF9A8B', '#A8E6CF'],
  cool: ['#4ECDC4', '#44A08D'],
  sunset: ['#FF8A80', '#FFD54F'],
  ocean: ['#00ACC1', '#0077BE'],
};

// Elevações (sombras) inspiradas no Material Design
export const Elevations = {
  1: {
    boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.08)',
    elevation: 1,
  },
  2: {
    boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.1)',
    elevation: 2,
  },
  3: {
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.12)',
    elevation: 3,
  },
  4: {
    boxShadow: '0px 6px 16px rgba(0, 0, 0, 0.14)',
    elevation: 4,
  },
  5: {
    boxShadow: '0px 8px 20px rgba(0, 0, 0, 0.16)',
    elevation: 5,
  },
};
