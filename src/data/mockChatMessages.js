import { MessageTypes } from '../types';

export const mockChatMessages = {
  '1': [
    {
      id: 'm1',
      senderId: '1',
      senderName: 'Maria Silva',
      text: 'Oi! Tudo bem? Obrigada por me contratar! 😊',
      timestamp: '2024-01-15T14:30:00.000Z',
      type: MessageTypes.TEXT,
      read: true
    },
    {
      id: 'm2',
      senderId: 'current_user',
      senderName: 'Você',
      text: 'Oi Maria! Estou bem, obrigado. Estou animado para nossa conversa!',
      timestamp: '2024-01-15T14:32:00.000Z',
      type: MessageTypes.TEXT,
      read: true
    },
    {
      id: 'm3',
      senderId: '1',
      senderName: 'Maria Silva',
      text: 'Que legal! O que você gostaria de fazer hoje? Podemos conversar, cozinhar juntos ou dar uma caminhada!',
      timestamp: '2024-01-15T14:33:00.000Z',
      type: MessageTypes.TEXT,
      read: true
    },
    {
      id: 'm4',
      senderId: 'current_user',
      senderName: 'Você',
      text: 'Adoraria aprender algumas receitas com você! Você poderia me ensinar?',
      timestamp: '2024-01-15T14:35:00.000Z',
      type: MessageTypes.TEXT,
      read: true
    },
    {
      id: 'm5',
      senderId: '1',
      senderName: 'Maria Silva',
      text: 'Claro! Vou preparar alguns ingredientes. Que tipo de comida você gosta mais?',
      timestamp: '2024-01-15T14:36:00.000Z',
      type: MessageTypes.TEXT,
      read: false
    }
  ],
  '2': [
    {
      id: 'm6',
      senderId: '2',
      senderName: 'João Santos',
      text: 'E aí! Pronto para se divertir? 🎮',
      timestamp: '2024-01-15T19:00:00.000Z',
      type: MessageTypes.TEXT,
      read: true
    },
    {
      id: 'm7',
      senderId: 'current_user',
      senderName: 'Você',
      text: 'Opa! Bora! Que jogo você recomenda?',
      timestamp: '2024-01-15T19:02:00.000Z',
      type: MessageTypes.TEXT,
      read: true
    },
    {
      id: 'm8',
      senderId: '2',
      senderName: 'João Santos',
      text: 'Tenho vários aqui! Você curte jogos de corrida ou aventura?',
      timestamp: '2024-01-15T19:03:00.000Z',
      type: MessageTypes.TEXT,
      read: false
    }
  ],
  '3': [
    {
      id: 'm9',
      senderId: '3',
      senderName: 'Ana Costa',
      text: 'Oi! Que bom te conhecer! ✨',
      timestamp: '2024-01-15T15:20:00.000Z',
      type: MessageTypes.TEXT,
      read: true
    },
    {
      id: 'm10',
      senderId: 'current_user',
      senderName: 'Você',
      text: 'Oi Ana! Vi que você é fotógrafa, que legal!',
      timestamp: '2024-01-15T15:22:00.000Z',
      type: MessageTypes.TEXT,
      read: true
    },
    {
      id: 'm11',
      senderId: '3',
      senderName: 'Ana Costa',
      text: 'Sim! Adoro capturar momentos especiais. Podemos fazer um ensaio se você quiser! 📸',
      timestamp: '2024-01-15T15:23:00.000Z',
      type: MessageTypes.TEXT,
      read: false
    }
  ]
};

export const mockConversations = [
  {
    id: '1',
    friendId: '1',
    friendName: 'Maria Silva',
    friendAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face',
    lastMessage: 'Claro! Vou preparar alguns ingredientes. Que tipo de comida você gosta mais?',
    lastMessageTime: '2024-01-15T14:36:00.000Z',
    unreadCount: 1,
    isOnline: true
  },
  {
    id: '2',
    friendId: '2',
    friendName: 'João Santos',
    friendAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
    lastMessage: 'Tenho vários aqui! Você curte jogos de corrida ou aventura?',
    lastMessageTime: '2024-01-15T19:03:00.000Z',
    unreadCount: 1,
    isOnline: false
  },
  {
    id: '3',
    friendId: '3',
    friendName: 'Ana Costa',
    friendAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face',
    lastMessage: 'Sim! Adoro capturar momentos especiais. Podemos fazer um ensaio se você quiser! 📸',
    lastMessageTime: '2024-01-15T15:23:00.000Z',
    unreadCount: 1,
    isOnline: true
  }
];
