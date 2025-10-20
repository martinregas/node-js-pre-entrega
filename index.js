const API_BASE_URL = 'https://fakestoreapi.com';

// Función usando fetch para interactuar con la API
async function makeRequest(url, options = {}) {
    try {
        const { method = 'GET', headers = {}, body } = options;
        
        const fetchOptions = {
            method,
            headers: {
                'Content-Type': 'application/json',
                ...headers
            }
        };
        
        if (body) {
            fetchOptions.body = JSON.stringify(body);
        }
        
        const response = await fetch(url, fetchOptions);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error('Error en la petición: ' + error.message);
    }
}

async function getAllProducts() {
    try {
        console.log('=== TODOS LOS PRODUCTOS ===');
        const products = await makeRequest(`${API_BASE_URL}/products`);
        console.log(JSON.stringify(products, null, 2));
    } catch (error) {
        console.error('Error al obtener productos:', error.message);
    }
}

async function getProductById(productId) {
    try {
        console.log(`=== PRODUCTO ID: ${productId} ===`);
        const product = await makeRequest(`${API_BASE_URL}/products/${productId}`);
        console.log(JSON.stringify(product, null, 2));
    } catch (error) {
        console.error(`Error al obtener el producto ${productId}:`, error.message);
    }
}

async function createProduct(title, price, category) {
    try {
        console.log('=== CREANDO PRODUCTO ===');
        const productData = {
            title: title,
            price: parseFloat(price),
            category: category,
            description: 'Producto creado desde la aplicación',
            image: 'https://via.placeholder.com/300x300'
        };
        
        const newProduct = await makeRequest(`${API_BASE_URL}/products`, {
            method: 'POST',
            body: productData
        });
        
        console.log('Producto creado exitosamente:');
        console.log(JSON.stringify(newProduct, null, 2));
    } catch (error) {
        console.error('Error al crear el producto:', error.message);
    }
}

async function deleteProduct(productId) {
    try {
        console.log(`=== ELIMINANDO PRODUCTO ID: ${productId} ===`);
        const deletedProduct = await makeRequest(`${API_BASE_URL}/products/${productId}`, {
            method: 'DELETE'
        });
        
        console.log('Producto eliminado exitosamente:');
        console.log(JSON.stringify(deletedProduct, null, 2));
    } catch (error) {
        console.error(`Error al eliminar el producto ${productId}:`, error.message);
    }
}

// ROUTER PATTERN - Sistema de rutas limpio y escalable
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

// Función para encontrar la ruta correcta
function findRoute(method, endpoint) {
    const methodRoutes = routes[method];
    if (!methodRoutes) return null;
    
    // Buscar ruta exacta primero
    if (methodRoutes[endpoint]) {
        return { handler: methodRoutes[endpoint], params: [] };
    }
    
    // Buscar ruta con parámetro (ej: products/15)
    for (const [route, handler] of Object.entries(methodRoutes)) {
        if (route.includes(':id')) {
            const routePattern = route.replace(':id', '');
            if (endpoint.startsWith(routePattern)) {
                const id = endpoint.split('/')[1];
                if (id && !isNaN(id)) {
                    return { handler, params: [id] };
                }
            }
        }
    }
    
    return null;
}

// Función para mostrar ayuda
function showHelp() {
    console.log('🚀 Gestión de Productos - FakeStore API');
    console.log('');
    console.log('Uso: npm run start <METHOD> <ENDPOINT> [PARAMS...]');
    console.log('');
    console.log('📋 Comandos disponibles:');
    console.log('  npm run start GET products                    # Obtener todos los productos');
    console.log('  npm run start GET products/15                 # Obtener producto específico');
    console.log('  npm run start POST products "Título" 100 cat  # Crear nuevo producto');
    console.log('  npm run start DELETE products/7               # Eliminar producto');
    console.log('');
    console.log('💡 Ejemplos:');
    console.log('  npm run start GET products');
    console.log('  npm run start POST products "Camiseta" 250 ropa');
    console.log('  npm run start DELETE products/5');
}

// Función principal usando Router Pattern
function main() {
    const args = process.argv.slice(2);
    
    if (args.length < 2) {
        showHelp();
        return;
    }
    
    const [method, endpoint, ...params] = args;
    const route = findRoute(method.toUpperCase(), endpoint);
    
    if (route) {
        try {
            route.handler(...route.params, ...params);
        } catch (error) {
            console.error(`❌ Error ejecutando comando: ${error.message}`);
        }
    } else {
        console.log(`❌ Ruta no encontrada: ${method.toUpperCase()} ${endpoint}`);
        showHelp();
    }
}

main();
