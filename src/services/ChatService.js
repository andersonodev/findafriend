import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiService from './ApiService';

class ChatService {
  constructor() {
    this.currentChatId = null;
    this.messageListeners = [];
    this.isConnected = false;
    this.socket = null;
  }

  // Conectar ao serviço de chat em tempo real
  async connect(userId) {
    try {
      // Em produção, conectar com WebSocket ou Firebase Realtime Database
      // this.socket = new WebSocket('wss://api.findafriend.com/chat');
      
      // Mock para desenvolvimento
      this.isConnected = true;
      console.log('Chat service conectado para usuário:', userId);
      
      // Simular conexão WebSocket
      this.setupSocketListeners();
      
      return true;
    } catch (error) {
      console.error('Erro ao conectar chat service:', error);
      return false;
    }
  }

  // Desconectar do serviço de chat
  disconnect() {
    if (this.socket) {
      this.socket.close();
    }
    
    this.isConnected = false;
    this.currentChatId = null;
    this.messageListeners = [];
    console.log('Chat service desconectado');
  }

  // Configurar listeners do WebSocket
  setupSocketListeners() {
    // Em produção, configurar com WebSocket real
    // this.socket.onmessage = (event) => {
    //   const data = JSON.parse(event.data);
    //   this.handleIncomingMessage(data);
    // };

    // this.socket.onopen = () => {
    //   console.log('WebSocket conectado');
    //   this.isConnected = true;
    // };

    // this.socket.onclose = () => {
    //   console.log('WebSocket desconectado');
    //   this.isConnected = false;
    // };

    console.log('Socket listeners configurados');
  }

  // Lidar com mensagens recebidas
  handleIncomingMessage(messageData) {
    this.messageListeners.forEach(listener => {
      if (listener.chatId === messageData.chatId) {
        listener.callback(messageData);
      }
    });
    
    // Salvar mensagem localmente
    this.saveMessageLocally(messageData);
  }

  // Obter lista de chats do usuário
  async getChatList() {
    try {
      // Em produção, usar ApiService
      // return await ApiService.getChatList();
      
      // Mock para desenvolvimento
      const mockChats = [
        {
          id: 'chat1',
          participantId: '1',
          participantName: 'Maria Silva',
          participantAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face',
          lastMessage: {
            text: 'Oi! Como você está?',
            timestamp: new Date().toISOString(),
            senderId: '1'
          },
          unreadCount: 2,
          isActive: true
        },
        {
          id: 'chat2',
          participantId: '2',
          participantName: 'João Santos',
          participantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
          lastMessage: {
            text: 'Perfeito! Vamos combinar os detalhes',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            senderId: 'current_user'
          },
          unreadCount: 0,
          isActive: true
        }
      ];
      
      return { data: mockChats };
    } catch (error) {
      console.error('Erro ao buscar lista de chats:', error);
      throw error;
    }
  }

  // Obter mensagens de um chat específico
  async getChatMessages(chatId, page = 1) {
    try {
      // Em produção, usar ApiService
      // return await ApiService.getChatMessages(chatId, page);
      
      // Tentar buscar mensagens locais primeiro
      const localMessages = await this.getLocalMessages(chatId);
      
      // Mock de mensagens
      const mockMessages = [
        {
          id: 'msg1',
          chatId,
          text: 'Oi! Tudo bem?',
          senderId: '1',
          senderName: 'Maria Silva',
          timestamp: new Date(Date.now() - 7200000).toISOString(),
          isRead: true,
          type: 'text'
        },
        {
          id: 'msg2',
          chatId,
          text: 'Oi Maria! Tudo ótimo, e você?',
          senderId: 'current_user',
          senderName: 'Você',
          timestamp: new Date(Date.now() - 7000000).toISOString(),
          isRead: true,
          type: 'text'
        },
        {
          id: 'msg3',
          chatId,
          text: 'Muito bem! Estou ansiosa para nosso encontro de hoje à tarde',
          senderId: '1',
          senderName: 'Maria Silva',
          timestamp: new Date(Date.now() - 6800000).toISOString(),
          isRead: true,
          type: 'text'
        },
        {
          id: 'msg4',
          chatId,
          text: 'Eu também! Já escolhi um lugar legal para irmos',
          senderId: 'current_user',
          senderName: 'Você',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          isRead: true,
          type: 'text'
        }
      ];
      
      return { data: mockMessages };
    } catch (error) {
      console.error('Erro ao buscar mensagens:', error);
      throw error;
    }
  }

  // Enviar mensagem
  async sendMessage(chatId, message, type = 'text') {
    try {
      const messageData = {
        id: 'msg_' + Date.now(),
        chatId,
        text: message,
        senderId: 'current_user',
        senderName: 'Você',
        timestamp: new Date().toISOString(),
        isRead: false,
        type
      };

      // Em produção, enviar via WebSocket ou API
      // if (this.isConnected && this.socket) {
      //   this.socket.send(JSON.stringify(messageData));
      // } else {
      //   await ApiService.sendMessage(chatId, message);
      // }

      // Salvar mensagem localmente
      await this.saveMessageLocally(messageData);
      
      // Notificar listeners
      this.messageListeners.forEach(listener => {
        if (listener.chatId === chatId) {
          listener.callback(messageData);
        }
      });

      return messageData;
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      throw error;
    }
  }

  // Enviar imagem
  async sendImage(chatId, imageUri) {
    try {
      // Em produção, fazer upload da imagem primeiro
      // const uploadedImage = await ApiService.uploadChatImage(imageUri);
      
      const imageMessage = {
        id: 'img_' + Date.now(),
        chatId,
        imageUri,
        senderId: 'current_user',
        senderName: 'Você',
        timestamp: new Date().toISOString(),
        isRead: false,
        type: 'image'
      };

      await this.saveMessageLocally(imageMessage);
      return imageMessage;
    } catch (error) {
      console.error('Erro ao enviar imagem:', error);
      throw error;
    }
  }

  // Adicionar listener para mensagens de um chat
  addMessageListener(chatId, callback) {
    const listener = { chatId, callback };
    this.messageListeners.push(listener);
    
    return () => {
      const index = this.messageListeners.indexOf(listener);
      if (index > -1) {
        this.messageListeners.splice(index, 1);
      }
    };
  }

  // Marcar mensagens como lidas
  async markMessagesAsRead(chatId) {
    try {
      // Em produção, enviar para API
      // await ApiService.markMessagesAsRead(chatId);
      
      // Atualizar mensagens locais
      const messages = await this.getLocalMessages(chatId);
      const updatedMessages = messages.map(msg => ({
        ...msg,
        isRead: true
      }));
      
      await this.saveLocalMessages(chatId, updatedMessages);
      
      return true;
    } catch (error) {
      console.error('Erro ao marcar mensagens como lidas:', error);
      return false;
    }
  }

  // Criar novo chat
  async createChat(participantId) {
    try {
      const chatId = `chat_${Date.now()}_${participantId}`;
      
      // Em produção, criar via API
      // const response = await ApiService.createChat(participantId);
      
      return {
        data: {
          id: chatId,
          participantId,
          messages: [],
          createdAt: new Date().toISOString()
        }
      };
    } catch (error) {
      console.error('Erro ao criar chat:', error);
      throw error;
    }
  }

  // Salvar mensagem localmente
  async saveMessageLocally(messageData) {
    try {
      const key = `chat_messages_${messageData.chatId}`;
      const existingMessages = await AsyncStorage.getItem(key);
      const messages = existingMessages ? JSON.parse(existingMessages) : [];
      
      // Evitar duplicatas
      const messageExists = messages.some(msg => msg.id === messageData.id);
      if (!messageExists) {
        messages.push(messageData);
        await AsyncStorage.setItem(key, JSON.stringify(messages));
      }
    } catch (error) {
      console.error('Erro ao salvar mensagem localmente:', error);
    }
  }

  // Obter mensagens locais
  async getLocalMessages(chatId) {
    try {
      const key = `chat_messages_${chatId}`;
      const messages = await AsyncStorage.getItem(key);
      return messages ? JSON.parse(messages) : [];
    } catch (error) {
      console.error('Erro ao buscar mensagens locais:', error);
      return [];
    }
  }

  // Salvar mensagens locais
  async saveLocalMessages(chatId, messages) {
    try {
      const key = `chat_messages_${chatId}`;
      await AsyncStorage.setItem(key, JSON.stringify(messages));
    } catch (error) {
      console.error('Erro ao salvar mensagens locais:', error);
    }
  }

  // Limpar dados locais do chat
  async clearLocalChatData(chatId) {
    try {
      const key = `chat_messages_${chatId}`;
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Erro ao limpar dados locais do chat:', error);
    }
  }

  // Verificar se o chat está ativo (pode enviar mensagens)
  isChatActive(chatId) {
    // Em produção, verificar status do agendamento
    // e se o pagamento foi processado
    return true; // Mock
  }

  // Obter estatísticas do chat
  async getChatStats() {
    try {
      const chats = await this.getChatList();
      const totalChats = chats.data.length;
      const unreadCount = chats.data.reduce((acc, chat) => acc + chat.unreadCount, 0);
      
      return {
        totalChats,
        unreadCount,
        activeChats: chats.data.filter(chat => chat.isActive).length
      };
    } catch (error) {
      console.error('Erro ao obter estatísticas do chat:', error);
      return { totalChats: 0, unreadCount: 0, activeChats: 0 };
    }
  }
}

export default new ChatService();
