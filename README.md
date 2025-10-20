# 🚀 Node.js Pre-Entrega - Gestión de Productos

Aplicación de línea de comandos para interactuar con la API de FakeStore, permitiendo consultar, crear y eliminar productos.

## 📋 Descripción

Este proyecto es una aplicación Node.js que consume la API REST de FakeStore para realizar operaciones CRUD sobre productos. Implementa patrones de diseño modernos como Router Pattern y utiliza las mejores prácticas de JavaScript ES6+.

## ✨ Características

- ✅ Consultar todos los productos
- ✅ Consultar un producto específico por ID
- ✅ Crear nuevos productos
- ✅ Eliminar productos existentes
- ✅ Router Pattern para manejo de rutas
- ✅ Código modular y escalable
- ✅ Sin dependencias externas

## 🛠️ Tecnologías

- **Node.js** (v18+)
- **JavaScript ES6+**
- **Fetch API**
- **FakeStore API**

## 📦 Instalación

1. Clona el repositorio:

git clone https://github.com/martinregas/node-js-pre-entrega.git
cd node-js-pre-entrega

2. No requiere instalación de dependencias (usa solo módulos nativos de Node.js)

## 🚀 Uso

### Comandos Disponibles

#### 1. Obtener todos los productos

npm run start GET products

#### 2. Obtener un producto específico

npm run start GET products/15

#### 3. Crear un nuevo producto

npm run start POST products "Nombre del Producto" 100 categoría

**Ejemplo:**

npm run start POST products "Camiseta Deportiva" 250 ropa

#### 4. Eliminar un producto

npm run start DELETE products/7

### Ver ayuda

npm run start

## 📁 Estructura del Proyecto

node-js-pre-entrega/
├── index.js          # Código principal de la aplicación
├── package.json      # Configuración del proyecto
└── README.md         # Documentación

## 🏗️ Arquitectura

El proyecto implementa un **Router Pattern** para el manejo de rutas:

const routes = {
    'GET': {
        'products': () => getAllProducts(),
        'products/:id': (id) => getProductById(id)
    },
    'POST': {
        'products': (title, price, category) => createProduct(title, price, category)
    },
    'DELETE': {
        'products/:id': (id) => deleteProduct(id)
    }
};

### Funciones Principales

- `makeRequest()` - Maneja todas las peticiones HTTP usando fetch
- `getAllProducts()` - Obtiene la lista completa de productos
- `getProductById()` - Obtiene un producto específico
- `createProduct()` - Crea un nuevo producto
- `deleteProduct()` - Elimina un producto
- `findRoute()` - Sistema de routing para comandos
- `main()` - Punto de entrada de la aplicación

## 🔧 Configuración

El proyecto usa ES6 modules, configurado en `package.json`:

{
  "type": "module",
  "scripts": {
    "start": "node index.js"
  }
}

## 📚 API Utilizada

**FakeStore API**: https://fakestoreapi.com

Endpoints utilizados:
- `GET /products` - Lista todos los productos
- `GET /products/:id` - Obtiene un producto específico
- `POST /products` - Crea un producto (simulado)
- `DELETE /products/:id` - Elimina un producto (simulado)

> **Nota:** La FakeStore API es una API de prueba. Las operaciones POST y DELETE se simulan pero no persisten en la base de datos.

## 🎯 Ejemplos de Uso

# Ver todos los productos
npm run start GET products

# Ver producto con ID 1
npm run start GET products/1

# Crear un producto
npm run start POST products "Laptop Gaming" 1200 electronics

# Eliminar producto con ID 5
npm run start DELETE products/5

## 👨‍💻 Autor

**Martín Regas**
