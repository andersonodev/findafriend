// Constantes de Design para o App Find a Friend
export const Colors = {
  // Cores Primárias - Gradiente Rosa-Turquesa
  primary: {
    main: '#FF6B8A',
    light: '#FF8FA3',
    dark: '#E85A7B',
    gradient: ['#FF6B8A', '#4ECDC4'],
  },
  
  // Cores Secundárias - Turquesa
  secondary: {
    main: '#4ECDC4',
    light: '#6ED5CD',
    dark: '#45B7B8',
  },
  
  // Cores de Status
  success: {
    main: '#4CAF50',
    light: '#81C784',
    dark: '#388E3C',
    background: '#F1F8E9',
  },
  
  error: {
    main: '#FF4757',
    light: '#FF6B7A',
    dark: '#E84142',
    background: '#FFEBEE',
  },
  
  warning: {
    main: '#FFA726',
    light: '#FFB74D',
    dark: '#F57C00',
    background: '#FFF8E1',
  },
  
  info: {
    main: '#29B6F6',
    light: '#4FC3F7',
    dark: '#0288D1',
    background: '#E3F2FD',
  },
  
  // Cores de Texto
  text: {
    primary: '#222',
    secondary: '#717171',
    tertiary: '#B0B0B0',
    inverse: '#FFFFFF',
    disabled: '#CCCCCC',
  },
  
  // Cores de Background
  background: {
    primary: '#FFFFFF',
    secondary: '#F7F7F7',
    tertiary: '#EBEBEB',
    overlay: 'rgba(0, 0, 0, 0.5)',
    card: '#FFFFFF',
  },
  
  // Cores de Border
  border: {
    light: '#EBEBEB',
    medium: '#DDDDDD',
    dark: '#B0B0B0',
    focus: '#FF6B8A',
  },
  
  // Cores Neutras para Skeleton e outros componentes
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
  },
  
  // Cores Especiais do FindAFriend
  friend: {
    online: '#4CAF50',
    away: '#FFA726',
    offline: '#BDBDBD',
    verified: '#1976D2',
    star: '#FFD700',
  },
  accent: {
    yellow: '#FFD700',
  },
  // Cor de sombra padrão
  shadow: {
    color: '#000000',
  },
};

// Tipografia - Sistema baseado no Airbnb
export const Typography = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    huge: 48,
  },
  
  fontWeight: {
    light: '300',
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
  
  // Alias para compatibilidade
  sizes: {
    small: 14,
    medium: 16,
    large: 18,
    xlarge: 20,
  },
  
  // Alias para compatibilidade
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
  
  lineHeight: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 26,
    xl: 28,
    xxl: 32,
    xxxl: 40,
    huge: 56,
  },
  
  // Estilos pré-definidos
  styles: {
    // Títulos
    h1: {
      fontSize: 32,
      fontWeight: '700',
      lineHeight: 40,
      color: Colors.text.primary,
    },
    h2: {
      fontSize: 24,
      fontWeight: '600',
      lineHeight: 32,
      color: Colors.text.primary,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
      color: Colors.text.primary,
    },
    h4: {
      fontSize: 18,
      fontWeight: '500',
      lineHeight: 26,
      color: Colors.text.primary,
    },
    
    // Corpo do texto
    body1: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 24,
      color: Colors.text.primary,
    },
    body2: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 20,
      color: Colors.text.secondary,
    },
    
    // Textos especiais
    caption: {
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 16,
      color: Colors.text.tertiary,
    },
    button: {
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
      color: Colors.text.inverse,
    },
    link: {
      fontSize: 16,
      fontWeight: '500',
      lineHeight: 24,
      color: Colors.primary.main,
    },
  },
};

// Espaçamentos - Sistema baseado em múltiplos de 4
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
  
  // Alias para compatibilidade
  small: 8,
  medium: 16,
  large: 24,
  
  // Espaçamentos específicos
  input: 16,
  button: 16,
  card: 16,
  screen: 20,
  section: 32,
};

// Border Radius - Cantos arredondados inspirados no Airbnb
export const BorderRadius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 50,
  circle: '50%',
  
  // Alias para compatibilidade
  small: 8,
  medium: 12,
  large: 16,
  
  // Específicos do app
  card: 12,
  button: 28,
  input: 12,
  modal: 20,
};

// Elevações e Sombras - Sistema Material Design adaptado para web
export const Elevations = {
  0: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
    boxShadow: 'none',
  },
  1: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
    boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.08)',
  },
  2: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.12)',
  },
  3: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 3,
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.16)',
  },
  4: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.20,
    shadowRadius: 16,
    elevation: 4,
    boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.20)',
  },
  5: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.24,
    shadowRadius: 24,
    elevation: 5,
  },
};

// Dimensões e Breakpoints
export const Layout = {
  window: {
    width: '100%',
    height: '100%',
  },
  
  // Dimensões de componentes
  header: {
    height: 60,
  },
  tabBar: {
    height: 80,
  },
  button: {
    height: 56,
    minWidth: 120,
  },
  input: {
    height: 52,
  },
  
  // Breakpoints responsivos
  breakpoints: {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
  },
};

// Animações - Durações e easings
export const Animations = {
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  
  easing: {
    ease: 'ease',
    easeIn: 'ease-in',
    easeOut: 'ease-out',
    easeInOut: 'ease-in-out',
  },
};

// Ícones - Mapeamento de ícones do app
export const Icons = {
  // Navegação
  home: 'home',
  search: 'search',
  heart: 'heart',
  heartOutline: 'heart-outline',
  chat: 'chatbubble',
  chatOutline: 'chatbubble-outline',
  profile: 'person',
  profileOutline: 'person-outline',
  
  // Ações
  add: 'add',
  close: 'close',
  back: 'arrow-back',
  forward: 'arrow-forward',
  up: 'chevron-up',
  down: 'chevron-down',
  left: 'chevron-back',
  right: 'chevron-forward',
  
  // Estados
  star: 'star',
  starOutline: 'star-outline',
  verified: 'checkmark-circle',
  online: 'radio-button-on',
  offline: 'radio-button-off',
  
  // FindAFriend específicos
  paw: 'paw',
  location: 'location',
  calendar: 'calendar',
  clock: 'time',
  phone: 'call',
  mail: 'mail',
  camera: 'camera',
  gallery: 'images',
  
  // Categorias
  music: 'musical-notes',
  sports: 'basketball',
  food: 'restaurant',
  travel: 'airplane',
  games: 'game-controller',
  arts: 'color-palette',
  books: 'book',
  movies: 'film',
  coffee: 'cafe',
  pets: 'paw',
  wellness: 'fitness',
  tech: 'laptop',
};

export default {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Elevations,
  Layout,
  Animations,
  Icons,
};
