const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// Rutas de archivos de datos
const dbPath = {
    platos: path.join(__dirname, 'server1.json'),
    facturas: path.join(__dirname, 'server2.json'),
    tragos: path.join(__dirname, 'server3.json')
};

// Crear servidor unificado
const server = http.createServer((req, res) => {
    // Habilitar CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Content-Type', 'application/json');

    // Manejar peticiones OPTIONS (CORS preflight)
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // Rutas del Server 1 - Platos/Comidas
    if (pathname === '/platos' && req.method === 'GET') {
        fs.createReadStream(dbPath.platos).pipe(res);
    } 
    else if (pathname === '/platos' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            try {
                const platos = JSON.parse(fs.readFileSync(dbPath.platos, 'utf8'));
                const nuevoPlato = JSON.parse(body);

                if (!nuevoPlato.nombre || nuevoPlato.precio === undefined) {
                    res.writeHead(400);
                    res.end(JSON.stringify({ message: 'Nombre y precio son requeridos' }));
                    return;
                }

                platos.push(nuevoPlato);
                fs.writeFileSync(dbPath.platos, JSON.stringify(platos, null, 4));
                res.writeHead(201);
                res.end(JSON.stringify(nuevoPlato));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Datos inválidos' }));
            }
        });
    }

    // Rutas del Server 2 - Facturas
    else if (pathname === '/facturas' && req.method === 'GET') {
        fs.readFile(dbPath.facturas, 'utf8', (err, data) => {
            if (err) {
                console.error('Error al leer facturas:', err);
                res.writeHead(500);
                res.end(JSON.stringify({ message: 'Error interno del servidor' }));
                return;
            }
            res.writeHead(200);
            res.end(data);
        });
    } 
    else if (pathname === '/facturas' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            try {
                const facturas = JSON.parse(fs.readFileSync(dbPath.facturas, 'utf8'));
                const nuevaFactura = JSON.parse(body);
                facturas.push(nuevaFactura);
                fs.writeFileSync(dbPath.facturas, JSON.stringify(facturas, null, 4));
                res.writeHead(201);
                res.end(JSON.stringify(nuevaFactura));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Datos inválidos al guardar factura' }));
            }
        });
    }
    else if (pathname === '/facturas' && req.method === 'DELETE') {
        try {
            fs.writeFileSync(dbPath.facturas, JSON.stringify([], null, 4));
            res.writeHead(200);
            res.end(JSON.stringify({ message: 'Historial de facturas borrado exitosamente' }));
        } catch (error) {
            console.error('Error al borrar historial:', error);
            res.writeHead(500);
            res.end(JSON.stringify({ message: 'Error al borrar el historial' }));
        }
    }

    // Rutas del Server 3 - Tragos
    else if (pathname === '/tragos' && req.method === 'GET') {
        fs.createReadStream(dbPath.tragos).pipe(res);
    }
    else if (pathname === '/tragos' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            try {
                const tragos = JSON.parse(fs.readFileSync(dbPath.tragos, 'utf8'));
                const nuevoTrago = JSON.parse(body);

                if (!nuevoTrago.nombre || nuevoTrago.precio === undefined) {
                    res.writeHead(400);
                    res.end(JSON.stringify({ message: 'Nombre y precio son requeridos' }));
                    return;
                }

                tragos.push(nuevoTrago);
                fs.writeFileSync(dbPath.tragos, JSON.stringify(tragos, null, 4));
                res.writeHead(201);
                res.end(JSON.stringify(nuevoTrago));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Datos inválidos' }));
            }
        });
    }

    // Ruta no encontrada
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Ruta no encontrada' }));
    }
});

// Iniciar servidor en puerto 3000
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════╗
║      🍽️  SERVIDOR UNIFICADO - RESTAURANTE  🍽️        ║
╚════════════════════════════════════════════════════════╝

✅ Servidor corriendo en http://localhost:${PORT}

📍 Endpoints disponibles:
   • GET  /platos       - Obtener lista de comidas
   • POST /platos       - Añadir nueva comida
   • GET  /facturas     - Obtener historial de facturas
   • POST /facturas     - Guardar nueva factura
   • GET  /tragos       - Obtener lista de tragos

📂 Abre 'index.html' en tu navegador para usar la app

Presiona Ctrl+C para detener el servidor
════════════════════════════════════════════════════════
    `);
});

module.exports = server;
