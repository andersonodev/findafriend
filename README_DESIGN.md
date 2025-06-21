# 🐾 Find a Friend - Design Airbnb-Inspired

## 📱 Sobre o Projeto

O **Find a Friend** é um aplicativo React Native que conecta pessoas em busca de companhia, inspirado na estética e experiência do usuário do Airbnb. O app permite que usuários encontrem "Friends" para atividades diversas, desde conversas casuais até aventuras e experiências compartilhadas.

## 🎨 Design System

### Paleta de Cores
- **Primária**: Rosa (#FF385C) inspirado no Airbnb
- **Secundária**: Turquesa (#4ECDC4) 
- **Gradiente**: Rosa para Turquesa
- **Neutros**: Escala de cinzas para textos e backgrounds
- **Estados**: Verde para sucesso, vermelho para erro

### Tipografia
- **Fontes**: System fonts (iOS/Android)
- **Hierarquia**: H1-H4, Body1-2, Caption, Label
- **Pesos**: Light (300) a ExtraBold (800)

### Espaçamentos
- **Sistema 8pt**: 4, 8, 16, 24, 32, 48, 64px
- **Cantos arredondados**: 4, 8, 12, 16, 20, 24px, full

## 🚀 Funcionalidades Implementadas

### ✅ Telas de Autenticação
- **Login**: Design moderno com gradiente e validação
- **Cadastro**: Formulário completo com máscaras
- **Sucesso**: Animações e feedback visual

### ✅ Dashboard (Airbnb-like)
- **Barra de busca**: Expansível com modal de filtros
- **Carrossel de categorias**: Interesses e atividades
- **Grid de Friends**: Layout em 2 colunas responsivo
- **Skeleton loaders**: Loading states elegantes
- **Pull-to-refresh**: Atualização de dados

### ✅ Friend Cards
- **Imagem destacada**: Fotos de alta qualidade
- **Botão favoritar**: Coração com estado
- **Badges**: Verificação e status online
- **Informações**: Nome, idade, localização, avaliação
- **Tags de interesses**: Visualização compacta
- **Preço**: Destacado e formatado

### ✅ Perfil do Friend
- **Galeria de fotos**: Imagens em destaque
- **Informações completas**: Bio, interesses, serviços
- **Calendário**: Disponibilidade interativa
- **Avaliações**: Lista com comentários
- **Botão de agendamento**: CTA fixo

### ✅ Sistema de Agendamento
- **3 passos**: Data/hora, duração, confirmação
- **Calendário interativo**: Seleção de datas
- **Slots de horário**: Disponibilidade em tempo real
- **Cálculo de preços**: Transparente com taxas
- **Resumo**: Detalhamento completo

### ✅ Filtros Avançados
- **Localização**: Campo com busca
- **Faixa de preço**: Sliders de valor
- **Gênero**: Seleção múltipla
- **Interesses**: Tags selecionáveis
- **Opções especiais**: Verificados, online

### ✅ Componentes Reutilizáveis
- **Button**: Variantes e estados
- **Input**: Validação e máscaras
- **SearchBar**: Modal expansível
- **CategoryCarousel**: Navegação horizontal
- **SkeletonLoader**: Estados de loading
- **CustomTabBar**: Navegação inferior

## 🛠️ Arquitetura

### Estrutura de Pastas
```
src/
├── components/          # Componentes reutilizáveis
├── screens/            # Telas do aplicativo
├── contexts/           # Context API (Auth)
├── data/              # Dados mockados
├── constants/         # Cores, layout, tipografia
└── types/             # Definições TypeScript
```

### Gerenciamento de Estado
- **Context API**: Autenticação global
- **useState**: Estados locais dos componentes
- **AsyncStorage**: Persistência de dados

### Dados Simulados
- **mockFriendsData**: 20+ perfis fictícios
- **mockChatMessages**: Conversas simuladas
- **mockUserData**: Dados do usuário e agendamentos

## 📋 Próximas Implementações

### 🔄 Em Desenvolvimento
- [ ] **Chat**: Tela de mensagens em tempo real
- [ ] **Perfil do Usuário**: Edição e configurações
- [ ] **Favoritos**: Lista de Friends salvos
- [ ] **Histórico**: Agendamentos passados
- [ ] **Notificações**: Sistema de alertas

### 🎯 Futuras Melhorias
- [ ] **Mapas**: Visualização geográfica
- [ ] **Avaliações**: Sistema de reviews
- [ ] **Pagamentos**: Integração real
- [ ] **Push Notifications**: Alertas em tempo real
- [ ] **Dark Mode**: Tema escuro

## 🚀 Como Executar

### Pré-requisitos
- Node.js 16+
- Expo CLI
- Simulador iOS/Android ou Expo Go

### Instalação
```bash
# Clonar repositório
git clone [repository-url]

# Instalar dependências
cd findafriendapp
npm install

# Iniciar servidor de desenvolvimento
npm start

# Executar no iOS
npm run ios

# Executar no Android
npm run android
```

### Dependências Principais
```json
{
  "@react-navigation/native": "^7.1.13",
  "@react-navigation/stack": "^7.3.6",
  "@react-navigation/bottom-tabs": "^7.3.4",
  "expo-linear-gradient": "^14.1.5",
  "react-native-calendars": "^1.1307.0",
  "react-native-gesture-handler": "^2.26.0",
  "@expo/vector-icons": "^14.1.0"
}
```

## 🎨 Screenshots

### Tela de Login
- Design moderno com gradiente
- Validação em tempo real
- Botões sociais (Google, Facebook, Apple)

### Dashboard
- Barra de busca estilo Airbnb
- Carrossel de categorias
- Grid responsivo de Friends
- Estados de loading elegantes

### Perfil do Friend
- Galeria de fotos destacada
- Informações completas
- Sistema de avaliações
- Botão de agendamento fixo

### Agendamento
- Processo em 3 etapas
- Calendário interativo
- Cálculo transparente de preços
- Resumo detalhado

## 🎯 Experiência do Usuário

### Micro-interações
- **Animações suaves**: Transições entre telas
- **Feedback háptico**: Confirmações de toque
- **Estados visuais**: Loading, sucesso, erro
- **Gestos**: Swipe, pull-to-refresh

### Acessibilidade
- **Contraste**: Cores adequadas para legibilidade
- **Tamanhos**: Botões e textos acessíveis
- **Navegação**: Fluxo intuitivo e lógico

### Performance
- **Otimizações**: Lazy loading de imagens
- **Memória**: Gestão eficiente de recursos
- **Responsividade**: Adaptação a diferentes telas

## 👥 Contribuição

Este projeto está em desenvolvimento ativo. Contribuições são bem-vindas!

### Como Contribuir
1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

### Padrões de Código
- **ESLint**: Configuração para React Native
- **Prettier**: Formatação automática
- **TypeScript**: Tipagem gradual
- **Componentes funcionais**: Hooks preferenciais

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

---

**Find a Friend** - Conectando pessoas, criando experiências! 🐾❤️
