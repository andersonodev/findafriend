#!/bin/bash

echo "🚀 Iniciando Find a Friend App com diagnóstico..."
echo "================================================"

# Verificar se estamos no diretório correto
if [ ! -f "package.json" ]; then
    echo "❌ Erro: package.json não encontrado"
    echo "Execute este script no diretório raiz do projeto"
    exit 1
fi

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 node_modules não encontrado. Instalando dependências..."
    npm install
fi

# Verificar se expo está instalado
if ! command -v expo &> /dev/null; then
    echo "📦 Expo CLI não encontrado. Instalando..."
    npm install -g @expo/cli
fi

# Limpar caches antigos
echo "🧹 Limpando caches..."
rm -rf .expo
rm -rf .metro-cache
rm -rf /tmp/metro-*
rm -rf ~/.expo/packager-info.json

# Verificar portas
echo "🔍 Verificando portas..."
if lsof -Pi :8081 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️ Porta 8081 em uso. Liberando..."
    kill $(lsof -Pi :8081 -sTCP:LISTEN -t) 2>/dev/null || true
    sleep 2
fi

if lsof -Pi :19000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️ Porta 19000 em uso. Liberando..."
    kill $(lsof -Pi :19000 -sTCP:LISTEN -t) 2>/dev/null || true
    sleep 2
fi

echo "📋 Informações do sistema:"
echo "Node.js: $(node --version)"
echo "npm: $(npm --version)"
echo "Expo: $(expo --version 2>/dev/null || echo 'Não instalado')"

echo ""
echo "🚀 Iniciando servidor de desenvolvimento..."
echo "Aguarde alguns segundos para o servidor iniciar..."
echo ""

# Tentar iniciar com diferentes métodos
if command -v expo &> /dev/null; then
    echo "Método 1: Usando Expo CLI"
    expo start --clear --localhost
elif command -v npx &> /dev/null; then
    echo "Método 2: Usando npx"
    npx expo start --clear --localhost
else
    echo "Método 3: Usando npm"
    npm start
fi
