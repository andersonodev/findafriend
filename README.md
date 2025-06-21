# FindAFriend App

Uma aplicação React Native para ajudar pets a encontrar um lar.

## 🚀 Funcionalidades Implementadas

### Telas de Autenticação
- ✅ **Tela de Login**: Interface moderna com validação de formulário
- ✅ **Tela de Cadastro**: Formulário completo com validações
- ✅ **Componentes Personalizados**: Input e Button reutilizáveis
- ✅ **Navegação**: Navegação suave entre telas
- ✅ **UI/UX**: Design moderno com gradientes e ícones

### Características das Telas

#### Tela de Login
- Campo de email com validação
- Campo de senha com opção de mostrar/ocultar
- Botão "Esqueceu sua senha?"
- Opções de login social (Google, Facebook, Apple)
- Link para cadastro
- Validação em tempo real
- Estados de loading

#### Tela de Cadastro
- Formulário completo com:
  - Nome completo
  - Email
  - Telefone (com máscara automática)
  - Senha
  - Confirmação de senha
- Checkbox para aceitar termos de uso
- Opções de cadastro social
- Validações robustas
- Formatação automática de telefone

### Componentes Personalizados

#### Input Component
- Design moderno com foco visual
- Suporte a diferentes tipos de teclado
- Opção de senha com botão show/hide
- Validação e exibição de erros
- Labels e placeholders customizáveis

#### Button Component
- Variantes primary e secondary
- Gradiente moderno
- Estados de loading
- Totalmente customizável

## 🎨 Design System

### Cores Principais
- **Primary Gradient**: #FF6B8A → #4ECDC4
- **Background**: #FFFFFF
- **Text Primary**: #333333
- **Text Secondary**: #666666
- **Error**: #FF4757
- **Border**: #E0E0E0

### Tipografia
- **Títulos**: System Font, Bold
- **Corpo**: System Font, Regular
- **Labels**: System Font, Medium

## 📱 Como Executar

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Iniciar o projeto**:
   ```bash
   npm start
   ```

3. **Executar no dispositivo**:
   - iOS: `npm run ios`
   - Android: `npm run android`
   - Web: `npm run web`

## 🔧 Dependências Principais

- **React Native**: Framework base
- **Expo**: Plataforma de desenvolvimento
- **React Navigation**: Navegação entre telas
- **Expo Linear Gradient**: Gradientes
- **Expo Vector Icons**: Ícones
- **React Native Safe Area Context**: Área segura
- **React Native Gesture Handler**: Gestos de navegação

## 📂 Estrutura do Projeto

```
src/
├── components/
│   ├── Button.js       # Componente de botão customizado
│   └── Input.js        # Componente de input customizado
└── screens/
    ├── LoginScreen.js     # Tela de login
    └── RegisterScreen.js  # Tela de cadastro
```

## 🔮 Próximos Passos

- [ ] Integração com backend/API
- [ ] Implementação de autenticação real
- [ ] Telas principais do app (home, perfil, etc.)
- [ ] Sistema de notificações
- [ ] Cadastro e listagem de pets
- [ ] Sistema de mensagens
- [ ] Geolocalização

## 🤝 Contribuição

Este é um projeto base para desenvolvimento. As funcionalidades de autenticação estão prontas para integração com APIs reais.

---

**Desenvolvido com ❤️ para ajudar pets a encontrar um lar**
