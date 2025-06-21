const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Resolver configuration
config.resolver = {
  ...config.resolver,
  alias: {
    '@': './src',
    '@components': './src/components',
    '@screens': './src/screens',
    '@services': './src/services',
    '@constants': './src/constants',
    '@contexts': './src/contexts',
    '@data': './src/data',
    '@types': './src/types'
  },
  sourceExts: [...config.resolver.sourceExts, 'mjs', 'cjs', 'svg'],
  assetExts: [...config.resolver.assetExts.filter(ext => ext !== 'svg'), 'glb', 'gltf', 'mtl', 'obj', 'dae'],
  platforms: ['ios', 'android', 'native', 'web']
};

// Transformer configuration
config.transformer = {
  ...config.transformer,
  getTransformOptions: async () => ({
    transform: {
      experimentalImportSupport: false,
      inlineRequires: false,
    },
  }),
  minifierPath: require.resolve('metro-minify-terser'),
  minifierConfig: {
    mangle: {
      keep_fnames: true,
    },
    output: {
      ascii_only: true,
      quote_keys: true,
      wrap_iife: true,
    },
    sourceMap: {
      includeSources: false,
    },
    toplevel: false,
    compress: {
      reduce_funcs: false,
    },
  },
  asyncRequireModulePath: require.resolve('metro-runtime/src/modules/asyncRequire'),
};

// Server configuration com foco em corrigir o problema MIME
config.server = {
  port: 8081,
  enhanceMiddleware: (middleware) => {
    return (req, res, next) => {
      // Corrigir problemas de MIME type 
      if (req.url) {
        // Aplicar Content-Type correto para todos os bundles
        if (req.url.endsWith('.bundle') || req.url.indexOf('.bundle?') >= 0 || req.url.includes('index.bundle')) {
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        } else if (req.url.includes('.map')) {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
        } else if (req.url.includes('.js')) {
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        } else if (req.url.includes('.json')) {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
        }
        
        // Cache control for development
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
      }
      
      // Fix CORS issues for development
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      
      return middleware(req, res, next);
    };
  },
};

// Watch folders
config.watchFolders = [__dirname];

// Desabilitar o cache store para resolver o erro "store.clear is not a function"
config.cacheStores = [];
config.cacheVersion = '1.0';

module.exports = config;
