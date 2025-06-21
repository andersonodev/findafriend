#!/bin/bash

# 🗺️ Find a Friend - Setup do Mapa Interativo
# Este script configura e valida o sistema de mapa interativo

echo "🗺️ Find a Friend - Configuração do Mapa Interativo"
echo "=================================================="

# Verificar se estamos no diretório correto
if [ ! -f "package.json" ]; then
    echo "❌ Erro: Execute este script no diretório raiz do projeto"
    exit 1
fi

# Verificar se o arquivo .env existe
if [ ! -f ".env" ]; then
    echo "❌ Erro: Arquivo .env não encontrado"
    echo "Crie o arquivo .env com suas chaves do Google Maps:"
    echo ""
    echo "GOOGLE_MAPS_API_KEY=\"sua-chave-aqui\""
    echo "GOOGLE_PLACES_API_KEY=\"sua-chave-aqui\""
    exit 1
fi

# Verificar se as chaves do Google Maps estão configuradas
if ! grep -q "GOOGLE_MAPS_API_KEY=" .env; then
    echo "❌ Erro: GOOGLE_MAPS_API_KEY não configurada no .env"
    exit 1
fi

if ! grep -q "GOOGLE_PLACES_API_KEY=" .env; then
    echo "❌ Erro: GOOGLE_PLACES_API_KEY não configurada no .env"
    exit 1
fi

echo "✅ Arquivo .env encontrado e configurado"

# Verificar dependências necessárias
echo ""
echo "📦 Verificando dependências..."

REQUIRED_PACKAGES=(
    "react-native-maps"
    "@react-native-community/slider"
    "expo-linear-gradient"
    "@expo/vector-icons"
    "@react-navigation/native"
    "@react-navigation/bottom-tabs"
    "@react-navigation/stack"
)

for package in "${REQUIRED_PACKAGES[@]}"; do
    if npm list "$package" > /dev/null 2>&1; then
        echo "✅ $package instalado"
    else
        echo "❌ $package não encontrado"
        echo "Execute: npm install $package"
        exit 1
    fi
done

# Verificar estrutura de arquivos
echo ""
echo "📁 Verificando estrutura de arquivos..."

REQUIRED_FILES=(
    "src/screens/InteractiveMapScreen.js"
    "src/components/FriendMapCard.js"
    "src/components/MapFilters.js"
    "src/services/GoogleMapsService.js"
    "src/services/LocationService.js"
    "src/config/apiConfig.js"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file existe"
    else
        echo "❌ $file não encontrado"
        exit 1
    fi
done

# Verificar configuração do app.json
echo ""
echo "🔧 Verificando configuração do app.json..."

if [ -f "app.json" ]; then
    if grep -q "com.google.android.geo.API_KEY" app.json; then
        echo "✅ Configuração do Google Maps encontrada no app.json"
    else
        echo "⚠️  Aviso: Configuração do Google Maps não encontrada no app.json"
        echo "Adicione a configuração para Android:"
        echo ""
        echo "\"android\": {"
        echo "  \"config\": {"
        echo "    \"googleMaps\": {"
        echo "      \"apiKey\": \"sua-chave-aqui\""
        echo "    }"
        echo "  }"
        echo "}"
    fi
else
    echo "❌ app.json não encontrado"
    exit 1
fi

# Verificar permissões
echo ""
echo "📱 Verificando permissões..."

if grep -q "ACCESS_FINE_LOCATION" app.json; then
    echo "✅ Permissão de localização configurada"
else
    echo "⚠️  Aviso: Permissão de localização pode não estar configurada"
fi

# Executar testes básicos
echo ""
echo "🧪 Executando testes básicos..."

# Verificar sintaxe dos arquivos principais
echo "Verificando sintaxe dos arquivos JavaScript..."

JS_FILES=(
    "src/screens/InteractiveMapScreen.js"
    "src/components/FriendMapCard.js"
    "src/components/MapFilters.js"
)

for file in "${JS_FILES[@]}"; do
    if node -c "$file" 2>/dev/null; then
        echo "✅ $file - sintaxe válida"
    else
        echo "❌ $file - erro de sintaxe"
        exit 1
    fi
done

# Informações finais
echo ""
echo "🎉 Configuração concluída com sucesso!"
echo ""
echo "📋 Próximos passos:"
echo ""
echo "1. 🚀 Inicie o projeto:"
echo "   npm start"
echo ""
echo "2. 📱 Teste no dispositivo/emulador:"
echo "   - Navegue para a aba 'Mapa'"
echo "   - Teste a busca de localização"
echo "   - Verifique os filtros"
echo "   - Teste a alternância mapa/lista"
echo ""
echo "3. 🔧 Funcionalidades principais:"
echo "   ✅ Mapa interativo com Google Maps"
echo "   ✅ Cards de Friends estilo Airbnb"
echo "   ✅ Sistema de filtros avançados"
echo "   ✅ Busca por localização"
echo "   ✅ Integração com navegação"
echo ""
echo "4. 📚 Documentação:"
echo "   Consulte README_MAPA_INTERATIVO.md para detalhes"
echo ""
echo "🎯 O sistema de mapa está pronto para uso!"
echo ""
echo "💡 Dicas:"
echo "   - Certifique-se de ter uma conexão com internet"
echo "   - Permita acesso à localização quando solicitado"
echo "   - As chaves do Google Maps devem ter as APIs necessárias habilitadas"
echo ""
echo "🆘 Problemas?"
echo "   - Verifique as chaves da API no .env"
echo "   - Confirme as permissões de localização"
echo "   - Consulte o troubleshooting no README"
