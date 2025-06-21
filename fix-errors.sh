#!/bin/bash

echo "🔧 Corrigindo erros 500 e MIME type no Find a Friend App..."
echo "================================================"

# Parar qualquer processo Expo/Metro em execução
echo "🛑 Parando processos em execução..."
pkill -f "expo start" 2>/dev/null || true
pkill -f "metro" 2>/dev/null || true
pkill -f "react-native" 2>/dev/null || true
pkill -f "node.*8081" 2>/dev/null || true

# Aguardar um momento para garantir que os processos pararam
sleep 3

# Limpar todos os caches
echo "🧹 Limpando caches..."
rm -rf node_modules/.cache
rm -rf .expo
rm -rf .metro-cache
rm -rf tmp/metro-*
rm -rf /tmp/metro-*
rm -rf ~/.expo
rm -rf ~/.npm/_cacache

# Verificar e instalar dependências necessárias
echo "📦 Verificando dependências..."

# Verificar se metro-minify-terser está instalado
if ! npm list metro-minify-terser > /dev/null 2>&1; then
    echo "📥 Instalando metro-minify-terser..."
    npm install --save-dev metro-minify-terser
fi

# Verificar outras dependências críticas
CRITICAL_DEPS=(
    "@expo/metro-runtime"
    "@babel/core"
    "babel-plugin-module-resolver"
    "expo"
    "react"
    "react-native"
)

for dep in "${CRITICAL_DEPS[@]}"; do
    if ! npm list "$dep" > /dev/null 2>&1; then
        echo "❌ Dependência crítica faltando: $dep"
        echo "   Execute: npm install"
        exit 1
    else
        echo "✅ $dep OK"
    fi
done

# Reinstalar react-native-maps se necessário
echo "🗺️  Verificando react-native-maps..."
if ! npm list react-native-maps > /dev/null 2>&1; then
    echo "📥 Instalando react-native-maps..."
    npm install react-native-maps
fi

# Verificar arquivo package.json para scripts
echo "📋 Verificando scripts no package.json..."
if ! grep -q '"start": "expo start"' package.json; then
    echo "⚠️  Script 'start' não encontrado no package.json"
fi

# Limpar cache do npm
echo "🧽 Limpando cache do npm..."
npm cache clean --force

# Verificar portas em uso
echo "🔍 Verificando portas em uso..."
if lsof -ti:8081 > /dev/null 2>&1; then
    echo "⚠️  Porta 8081 está em uso. Matando processo..."
    kill -9 $(lsof -ti:8081) 2>/dev/null || true
    sleep 2
fi

if lsof -ti:19000 > /dev/null 2>&1; then
    echo "⚠️  Porta 19000 está em uso. Matando processo..."
    kill -9 $(lsof -ti:19000) 2>/dev/null || true
    sleep 2
fi

if lsof -ti:19001 > /dev/null 2>&1; then
    echo "⚠️  Porta 19001 está em uso. Matando processo..."
    kill -9 $(lsof -ti:19001) 2>/dev/null || true
    sleep 2
fi

# Verificar configuração do Expo
echo "⚙️  Verificando configuração do Expo..."
if [ ! -f "app.json" ]; then
    echo "❌ app.json não encontrado!"
    exit 1
fi

if [ ! -f "babel.config.js" ]; then
    echo "❌ babel.config.js não encontrado!"
    exit 1
fi

if [ ! -f "metro.config.js" ]; then
    echo "❌ metro.config.js não encontrado!"
    exit 1
fi

# Verificar configuração do Google Maps
echo "🗺️  Verificando configuração do Google Maps..."
if grep -q "YOUR_GOOGLE_MAPS_API_KEY" .env 2>/dev/null; then
    echo "⚠️  Google Maps API Key não configurada no .env"
fi

echo ""
echo "✅ Correções aplicadas com sucesso!"
echo "================================================"
echo ""
echo "🚀 Para iniciar o projeto:"
echo "   1. npm start"
echo "   2. Pressione 'w' para abrir no navegador"
echo "   3. Ou 'i' para iOS / 'a' para Android"
echo ""
echo "📱 Se ainda houver erros:"
echo "   - Verifique se todas as API keys estão configuradas no .env"
echo "   - Tente reabrir o projeto no VS Code"
echo "   - Execute 'npx expo install --fix' se necessário"
echo ""
echo "🔧 Em caso de erro 500 persistente:"
echo "   - Feche o terminal e abra um novo"
echo "   - Execute 'npm start -- --clear'"
echo "   - Ou tente 'npx expo start --clear'"
