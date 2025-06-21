#!/bin/bash

# Find a Friend - Script de Setup
# Este script ajuda na configuração inicial do projeto

echo "🚀 Find a Friend - Setup de Desenvolvimento"
echo "==========================================="

# Verificar se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não encontrado. Instale o Node.js primeiro."
    exit 1
fi

# Verificar se o npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm não encontrado. Instale o npm primeiro."
    exit 1
fi

echo "✅ Node.js $(node --version) encontrado"
echo "✅ npm $(npm --version) encontrado"

# Instalar dependências
echo ""
echo "📦 Instalando dependências..."
npm install

# Verificar se a instalação foi bem-sucedida
if [ $? -eq 0 ]; then
    echo "✅ Dependências instaladas com sucesso"
else
    echo "❌ Erro na instalação das dependências"
    exit 1
fi

# Criar arquivo de configuração local se não existir
CONFIG_FILE="src/config/apiConfig.local.js"
if [ ! -f "$CONFIG_FILE" ]; then
    echo ""
    echo "⚙️  Criando arquivo de configuração local..."
    cp src/config/apiConfig.js "$CONFIG_FILE"
    echo "✅ Arquivo criado: $CONFIG_FILE"
    echo "⚠️  IMPORTANTE: Edite $CONFIG_FILE com suas chaves de API"
fi

# Verificar dependências específicas
echo ""
echo "🔍 Verificando dependências específicas..."

# React Native Maps
if npm list react-native-maps > /dev/null 2>&1; then
    echo "✅ react-native-maps instalado"
else
    echo "❌ react-native-maps não encontrado"
fi

# React Native Geolocation Service
if npm list react-native-geolocation-service > /dev/null 2>&1; then
    echo "✅ react-native-geolocation-service instalado"
else
    echo "❌ react-native-geolocation-service não encontrado"
fi

# React Native Permissions
if npm list react-native-permissions > /dev/null 2>&1; then
    echo "✅ react-native-permissions instalado"
else
    echo "❌ react-native-permissions não encontrado"
fi

# Verificar se o Expo está instalado globalmente
if command -v expo &> /dev/null; then
    echo "✅ Expo CLI $(expo --version) encontrado"
else
    echo "⚠️  Expo CLI não encontrado globalmente"
    echo "   Para instalar: npm install -g @expo/cli"
fi

echo ""
echo "📋 Checklist de Configuração:"
echo "───────────────────────────────"
echo "□ 1. Configurar Google Maps API Key"
echo "   - Acesse: https://console.cloud.google.com/"
echo "   - Ative: Maps SDK, Places API, Geocoding API"
echo "   - Edite: $CONFIG_FILE"
echo ""
echo "□ 2. Configurar Firebase (para notificações)"
echo "   - Crie projeto: https://console.firebase.google.com/"
echo "   - Configure Cloud Messaging"
echo "   - Baixe arquivos de configuração"
echo ""
echo "□ 3. Configurar Backend URL"
echo "   - Edite BASE_URL em $CONFIG_FILE"
echo "   - Configure endpoints da API"
echo ""
echo "□ 4. Configurar chaves de pagamento"
echo "   - Stripe: https://stripe.com"
echo "   - Mercado Pago: https://mercadopago.com.br"
echo ""

# Verificar se estamos em um projeto Expo
if [ -f "app.json" ]; then
    echo "✅ Projeto Expo detectado"
    
    # Sugerir comandos para iniciar
    echo ""
    echo "🎯 Para iniciar o desenvolvimento:"
    echo "   npm start          # Inicia o Expo"
    echo "   npm run android    # Android"
    echo "   npm run ios        # iOS"
    echo ""
else
    echo "⚠️  app.json não encontrado - pode não ser um projeto Expo"
fi

echo "📚 Documentação:"
echo "   README_IMPLEMENTATION.md - Guia completo de implementação"
echo "   src/config/apiConfig.js  - Configurações de API"
echo ""
echo "✨ Setup concluído! Leia o README_IMPLEMENTATION.md para próximos passos."
