import { ServiceTypes } from '../types';

export const mockFriendsData = [
  {
    id: '1',
    name: 'Maria Silva',
    age: 28,
    gender: 'female',
    location: {
      city: 'São Paulo',
      state: 'SP',
      neighborhood: 'Vila Madalena',
      fullAddress: 'Vila Madalena, São Paulo - SP',
      coordinates: {
        latitude: -23.5505,
        longitude: -46.6333
      }
    },
    pricePerHour: 45.00,
    interests: ['Música', 'Caminhada', 'Leitura', 'Culinária'],
    rating: 4.8,
    reviewsCount: 127,
    isVerified: true,
    profilePicture: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    bio: 'Amo passar tempo com pessoas especiais e criar momentos únicos. Adoro cozinhar, passear e ter conversas profundas sobre a vida.',
    services: [ServiceTypes.COMPANIONSHIP, ServiceTypes.CONVERSATION, ServiceTypes.ACTIVITIES],
    availability: {
      monday: { available: true, hours: ['09:00-18:00'] },
      tuesday: { available: true, hours: ['09:00-18:00'] },
      wednesday: { available: true, hours: ['09:00-18:00'] },
      thursday: { available: true, hours: ['09:00-18:00'] },
      friday: { available: true, hours: ['09:00-20:00'] },
      saturday: { available: true, hours: ['10:00-22:00'] },
      sunday: { available: false, hours: [] }
    },
    photos: [
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=300&fit=crop&crop=face'
    ],
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    isOnline: true,
    lastSeen: new Date().toISOString(),
    minBookingHours: 2
  },
  {
    id: '2',
    name: 'João Santos',
    age: 32,
    gender: 'male',
    location: {
      city: 'Rio de Janeiro',
      state: 'RJ',
      neighborhood: 'Copacabana',
      fullAddress: 'Copacabana, Rio de Janeiro - RJ',
      coordinates: {
        latitude: -22.9068,
        longitude: -43.1729
      }
    },
    pricePerHour: 52.00,
    interests: ['Esportes', 'Tecnologia', 'Cinema', 'Viagens'],
    rating: 4.9,
    reviewsCount: 89,
    isVerified: true,
    profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Desenvolvedor apaixonado por tecnologia e esportes. Adoro compartilhar experiências e ajudar pessoas a se divertirem.',
    services: [ServiceTypes.ENTERTAINMENT, ServiceTypes.ACTIVITIES, ServiceTypes.CONVERSATION],
    availability: {
      monday: { available: true, hours: ['18:00-22:00'] },
      tuesday: { available: true, hours: ['18:00-22:00'] },
      wednesday: { available: true, hours: ['18:00-22:00'] },
      thursday: { available: true, hours: ['18:00-22:00'] },
      friday: { available: true, hours: ['18:00-23:00'] },
      saturday: { available: true, hours: ['09:00-23:00'] },
      sunday: { available: true, hours: ['09:00-20:00'] }
    },
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face'
    ],
    videoUrl: null,
    isOnline: false,
    lastSeen: '2024-01-15T14:30:00.000Z',
    minBookingHours: 1
  },
  {
    id: '3',
    name: 'Ana Costa',
    age: 25,
    gender: 'female',
    location: {
      city: 'Belo Horizonte',
      state: 'MG',
      neighborhood: 'Savassi',
      fullAddress: 'Savassi, Belo Horizonte - MG',
      coordinates: {
        latitude: -19.9167,
        longitude: -43.9345
      }
    },
    pricePerHour: 38.00,
    interests: ['Arte', 'Fotografia', 'Natureza', 'Yoga'],
    rating: 4.7,
    reviewsCount: 156,
    isVerified: true,
    profilePicture: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    bio: 'Artista e fotógrafa que ama explorar a natureza e praticar mindfulness. Vamos criar memórias especiais juntos!',
    services: [ServiceTypes.COMPANIONSHIP, ServiceTypes.ACTIVITIES, ServiceTypes.EMOTIONAL_SUPPORT],
    availability: {
      monday: { available: true, hours: ['14:00-19:00'] },
      tuesday: { available: true, hours: ['14:00-19:00'] },
      wednesday: { available: true, hours: ['14:00-19:00'] },
      thursday: { available: true, hours: ['14:00-19:00'] },
      friday: { available: true, hours: ['14:00-21:00'] },
      saturday: { available: true, hours: ['08:00-18:00'] },
      sunday: { available: true, hours: ['08:00-18:00'] }
    },
    photos: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=300&h=300&fit=crop&crop=face'
    ],
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    isOnline: true,
    lastSeen: new Date().toISOString(),
    minBookingHours: 2
  },
  {
    id: '4',
    name: 'Carlos Oliveira',
    age: 35,
    gender: 'male',
    location: {
      city: 'Porto Alegre',
      state: 'RS',
      neighborhood: 'Moinhos de Vento',
      fullAddress: 'Moinhos de Vento, Porto Alegre - RS',
      coordinates: {
        latitude: -30.0346,
        longitude: -51.2177
      }
    },
    pricePerHour: 48.00,
    interests: ['História', 'Literatura', 'Música Clássica', 'Xadrez'],
    rating: 4.9,
    reviewsCount: 203,
    isVerified: true,
    profilePicture: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    bio: 'Professor aposentado que adora compartilhar conhecimento e ter conversas intelectuais estimulantes.',
    services: [ServiceTypes.CONVERSATION, ServiceTypes.EMOTIONAL_SUPPORT, ServiceTypes.ENTERTAINMENT],
    availability: {
      monday: { available: true, hours: ['09:00-17:00'] },
      tuesday: { available: true, hours: ['09:00-17:00'] },
      wednesday: { available: true, hours: ['09:00-17:00'] },
      thursday: { available: true, hours: ['09:00-17:00'] },
      friday: { available: true, hours: ['09:00-17:00'] },
      saturday: { available: true, hours: ['10:00-16:00'] },
      sunday: { available: false, hours: [] }
    },
    photos: [
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face'
    ],
    videoUrl: null,
    isOnline: true,
    lastSeen: new Date().toISOString(),
    minBookingHours: 1
  },
  {
    id: '5',
    name: 'Fernanda Lima',
    age: 29,
    gender: 'female',
    location: {
      city: 'Brasília',
      state: 'DF',
      neighborhood: 'Asa Sul',
      fullAddress: 'Asa Sul, Brasília - DF',
      coordinates: {
        latitude: -15.7942,
        longitude: -47.8822
      }
    },
    pricePerHour: 55.00,
    interests: ['Dança', 'Fitness', 'Nutrição', 'Moda'],
    rating: 4.8,
    reviewsCount: 92,
    isVerified: true,
    profilePicture: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
    bio: 'Personal trainer e instrutora de dança. Vamos nos exercitar juntos e cuidar da nossa saúde de forma divertida!',
    services: [ServiceTypes.ACTIVITIES, ServiceTypes.ENTERTAINMENT, ServiceTypes.EMOTIONAL_SUPPORT],
    availability: {
      monday: { available: true, hours: ['06:00-10:00', '17:00-21:00'] },
      tuesday: { available: true, hours: ['06:00-10:00', '17:00-21:00'] },
      wednesday: { available: true, hours: ['06:00-10:00', '17:00-21:00'] },
      thursday: { available: true, hours: ['06:00-10:00', '17:00-21:00'] },
      friday: { available: true, hours: ['06:00-10:00', '17:00-22:00'] },
      saturday: { available: true, hours: ['07:00-12:00'] },
      sunday: { available: true, hours: ['07:00-12:00'] }
    },
    photos: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=300&h=300&fit=crop&crop=face',
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face'
    ],
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    isOnline: false,
    lastSeen: '2024-01-15T12:45:00.000Z',
    minBookingHours: 1
  }
];

// Dados de avaliações mockadas
export const mockReviews = {
  '1': [
    {
      id: 'r1',
      userId: 'u1',
      userName: 'Pedro Alves',
      userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
      rating: 5,
      comment: 'Maria é incrível! Passou uma tarde maravilhosa comigo, conversamos muito e ela cozinhou um almoço delicioso. Super recomendo!',
      date: '2024-01-10T14:30:00.000Z'
    },
    {
      id: 'r2',
      userId: 'u2',
      userName: 'Lucia Santos',
      userAvatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=50&h=50&fit=crop&crop=face',
      rating: 5,
      comment: 'Experiência fantástica! Maria é muito carinhosa e atenciosa. Me ajudou muito em um momento difícil.',
      date: '2024-01-08T16:15:00.000Z'
    },
    {
      id: 'r3',
      userId: 'u3',
      userName: 'Roberto Silva',
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face',
      rating: 4,
      comment: 'Muito boa companhia. Fomos caminhar no parque e foi muito relaxante. Voltaria a contratar com certeza.',
      date: '2024-01-05T10:00:00.000Z'
    }
  ],
  '2': [
    {
      id: 'r4',
      userId: 'u4',
      userName: 'Amanda Costa',
      userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
      rating: 5,
      comment: 'João é muito divertido! Jogamos videogame e assistimos uns filmes. Passou super rápido!',
      date: '2024-01-12T20:30:00.000Z'
    },
    {
      id: 'r5',
      userId: 'u5',
      userName: 'Felipe Rocha',
      userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
      rating: 5,
      comment: 'Cara muito gente boa! Conversamos sobre tecnologia por horas. Super inteligente e engraçado.',
      date: '2024-01-09T19:45:00.000Z'
    }
  ],
  '3': [
    {
      id: 'r6',
      userId: 'u6',
      userName: 'Marina Oliveira',
      userAvatar: 'https://images.unsplash.com/photo-1506863530036-1efeddceb993?w=50&h=50&fit=crop&crop=face',
      rating: 5,
      comment: 'Ana tem uma energia incrível! Fizemos yoga no parque e depois um ensaio fotográfico. Amei!',
      date: '2024-01-11T15:20:00.000Z'
    }
  ],
  '4': [
    {
      id: 'r7',
      userId: 'u7',
      userName: 'Gabriel Lima',
      userAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=50&h=50&fit=crop&crop=face',
      rating: 5,
      comment: 'Professor fantástico! Conversamos sobre história por horas. Muito culto e interessante.',
      date: '2024-01-07T14:00:00.000Z'
    }
  ],
  '5': [
    {
      id: 'r8',
      userId: 'u8',
      userName: 'Camila Santos',
      userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=50&h=50&fit=crop&crop=face',
      rating: 4,
      comment: 'Fernanda é muito motivadora! Fez um treino personalizado comigo. Voltarei sempre!',
      date: '2024-01-06T18:30:00.000Z'
    }
  ]
};
