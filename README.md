# 🍽️ Sistema de Gestión de Restaurante - SOA

<div align="center">

![alt text](image.png)

![alt text](image-2.png)

![alt text](image-1.png)

</div>

Una aplicación web moderna para gestionar la carta de un restaurante con menú de comidas, tragos y sistema de facturas integrado. Utiliza una **arquitectura orientada a servicios (SOA)** con un servidor Node.js unificado.

---

## ✨ Características

- 📋 **Menú de Comidas** - Lista completa de platos disponibles
- 🍹 **Carta de Tragos** - Bebidas disponibles
- 🛒 **Carrito de Compras** - Gestión de pedidos en tiempo real
- 💰 **Cálculo Automático** - Subtotal, IGV (18%) y total
- 💾 **Sistema de Facturas** - Guardar y consultar historial de compras
- ➕ **Agregar Platos** - Funcionalidad para añadir nuevos items al menú
- 🎨 **Interfaz Moderna** - Diseño responsivo con Bootstrap 5
- ⚡ **API REST** - Backend Node.js con gestión de datos JSON

---

## 🚀 Inicio Rápido

### Requisitos

- **Node.js** v12 o superior ([descargar](https://nodejs.org/))

### Instalación

1. **Clona o descarga el proyecto**
   ```bash
   cd nuevo_node
   ```

2. **Ejecuta el servidor unificado** (elige una opción)

   **Opción A - Hacer doble clic en `iniciar.bat`** (Recomendado para Windows)
   ```
   Simplemente haz doble clic en el archivo "iniciar.bat"
   ```

   **Opción B - Desde terminal/CMD**
   ```bash
   node server.js
   ```

3. **Abre la aplicación en tu navegador**
   - Haz doble clic en `index.html`, o
   - Navega a `http://localhost:3000` (abriendo `index.html`)

4. **¡Listo!** 🎉
   - Verás el menú de comidas y tragos
   - Puedes agregar items a tu pedido
   - El total se calcula automáticamente

---

## 📚 Estructura del Proyecto

```
nuevo_node/
├── 📄 README.md                 ← Este archivo
├── 🚀 server.js                 ← Servidor unificado (puerto 3000)
├── 🔧 iniciar.bat               ← Script de inicio para Windows
│
├── 🌐 CLIENTE (Frontend)
├── ├── 📄 index.html             ← Página principal
├── ├── 📄 cuentas.html           ← Historial de facturas
├── ├── 📁 js/
├── │   ├── main.js               ← Lógica principal
├── │   └── cuentas.js            ← Lógica de historial
├── └── 📁 css/
│       └── style.css             ← Estilos personalizados
│
├── 💾 BASE DE DATOS (JSON)
├── ├── server1.json              ← Comidas
├── ├── server2.json              ← Facturas
├── └── server3.json              ← Tragos
│
└── 📖 DOCUMENTACIÓN
    ├── GUIA_INTEGRADA.md         ← Guía de integración
    └── server1.json, etc.         ← Datos iniciales
```

---

## 🔌 API Endpoints

El servidor unificado expone los siguientes endpoints en `http://localhost:3000`:

### Comidas (Platos)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/platos` | Obtiene la lista de comidas |
| `POST` | `/platos` | Añade un nuevo plato |

**Ejemplo POST:**
```json
{
  "nombre": "Sudado de Pescado",
  "precio": 42.50
}
```

### Tragos (Bebidas)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/tragos` | Obtiene la lista de tragos |

### Facturas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/facturas` | Obtiene el historial de facturas |
| `POST` | `/facturas` | Guarda una nueva factura |

**Ejemplo POST:**
```json
{
  "subtotal": 125.50,
  "igv": 22.59,
  "total": 148.09,
  "fecha": "2026-04-28T02:30:00.000Z",
  "items": [
    { "nombre": "Lomo Saltado", "precio": 35.50 },
    { "nombre": "Pisco Sour", "precio": 25.00 }
  ]
}
```

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso |
|------------|-----|
| **Node.js** | Runtime del servidor |
| **HTTP (nativo)** | Protocolo de servidor web |
| **JSON** | Almacenamiento de datos |
| **HTML5** | Estructura del cliente |
| **CSS3** | Estilos |
| **JavaScript (Vanilla)** | Lógica del cliente |
| **Bootstrap 5** | Framework CSS responsivo |
| **Fetch API** | Comunicación cliente-servidor |

---

## 📋 Menú Inicial

### Comidas (server1.json)
- Lomo Saltado - S/. 35.50
- Ají de Gallina - S/. 30.00
- Ceviche - S/. 40.00
- Arroz con Pato - S/. 25.00
- Cabrito - S/. 32.00
- Milanesa de Pollo - S/. 15.00

### Tragos (server3.json)
- Pisco Sour - S/. 25.00
- Chilcano - S/. 22.00
- Cerveza Pilsen - S/. 12.00

---

## 🎯 Flujo de Uso

1. **Cargar la Página**
   - El cliente carga automáticamente comidas y tragos desde el servidor

2. **Explorar Menú**
   - Visualiza todos los platos y bebidas disponibles

3. **Agregar Platos**
   - Completa el formulario "Añadir Nuevo Plato al Menú"
   - Ingresa nombre y precio
   - Haz clic en "Añadir"
   - El nuevo plato aparecerá en el menú

4. **Hacer Pedido**
   - Haz clic en "Añadir al Pedido" en cualquier plato o trago
   - Los items aparecen en "Mi Pedido" (panel derecho)
   - El total se calcula automáticamente

5. **Finalizar Compra**
   - Haz clic en "Finalizar y Pagar"
   - La factura se guarda en el historial
   - El pedido se limpia automáticamente

6. **Consultar Historial**
   - Haz clic en "Ver Historial de Cuentas"
   - Ve todas las facturas guardadas
   - Expande cada una para ver detalles

---

## 🔧 Configuración

### Cambiar Puerto

Edita `server.js` línea final:

```javascript
// Cambiar de 3000 a otro puerto:
server.listen(3000, () => { ... });
```

### Cambiar Ruta de Datos

Edita `server.js` líneas 5-9:

```javascript
const dbPath = {
    platos: path.join(__dirname, 'server1.json'),
    facturas: path.join(__dirname, 'server2.json'),
    tragos: path.join(__dirname, 'server3.json')
};
```

---

## 🐛 Solución de Problemas

### Error: "Puerto 3000 ya en uso"

En PowerShell/CMD:
```bash
# Encontrar proceso en puerto 3000
netstat -ano | findstr :3000

# Terminar el proceso (reemplaza PID)
taskkill /PID <PID> /F
```

### Los archivos JSON están vacíos

Reemplaza su contenido con:

**server1.json** (comidas):
```json
[
    { "nombre": "Lomo Saltado", "precio": 35.50 },
    { "nombre": "Ají de Gallina", "precio": 30.00 }
]
```

**server2.json** (facturas):
```json
[]
```

**server3.json** (tragos):
```json
[
    { "nombre": "Pisco Sour", "precio": 25.00 },
    { "nombre": "Cerveza Pilsen", "precio": 12.00 }
]
```

### El cliente no conecta con el servidor

1. Verifica que `server.js` esté ejecutándose
2. Abre la consola del navegador (`F12` → Console)
3. Busca errores de red (CORS, conexión rechazada, etc.)
4. Asegúrate de que los URLs en `js/main.js` y `js/cuentas.js` usen `http://localhost:3000`

---

## 📈 Mejoras Futuras

- [ ] Autenticación de usuarios
- [ ] Base de datos SQL (MySQL, PostgreSQL)
- [ ] Panel de administración
- [ ] Reportes de ventas
- [ ] Sistema de órdenes en tiempo real
- [ ] Integración de pagos online
- [ ] Aplicación móvil
- [ ] Historial de cambios en menú

---

## 📝 Licencia

Este proyecto es de código abierto y puede ser modificado libremente para propósitos educativos y comerciales.

---

## 👨‍💻 Autor

Sistema desarrollado como proyecto SOA (Arquitectura Orientada a Servicios) para la carrera de Ingeniería de Sistemas.

---

## 📞 Soporte

Para reportar problemas o sugerencias, revisa los archivos de documentación incluidos o contacta al equipo de desarrollo.

---

## 🎓 Conceptos Clave

### SOA (Arquitectura Orientada a Servicios)
Este proyecto implementa SOA con:
- **Servicios Independientes**: Cada endpoint maneja un dominio específico
- **Comunicación vía API REST**: Los servicios se comunican por HTTP
- **Servidor Unificado**: Integración de múltiples servicios en una aplicación

### CORS (Cross-Origin Resource Sharing)
Habilitado para permitir que el cliente (navegador) se comunique con el servidor sin restricciones.

### RESTful API
Sigue principios REST:
- GET: Lectura de datos
- POST: Creación de datos
- Headers de Content-Type correctos
- Códigos HTTP apropiados (200, 201, 400, 404, 500)

---

**¡Gracias por usar el Sistema de Gestión de Restaurante! 🍽️**
