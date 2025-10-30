# Backend ETB Solicitudes

Este es el backend para el sistema de gestión de solicitudes de ETB. El proyecto está construido con Node.js y Express.

## Requisitos Previos

- Node.js (versión 14 o superior)
- npm (normalmente viene con Node.js)

## Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
```

2. Navega al directorio del proyecto:
```bash
cd Backend
```

3. Instala las dependencias:
```bash
npm install
```

4. Inicia el servidor en modo desarrollo:
```bash
npm run dev
```

El servidor se iniciará en `http://localhost:3000` (o el puerto configurado en las variables de entorno).

## API Endpoints

### Obtener todas las solicitudes
- **GET** `/solicitudes`
- **Respuesta**: Lista de todas las solicitudes ordenadas por ID descendente
```json
[
  {
    "id": 1,
    "ciudadano": "Juan Pérez",
    "tipo_servicio": "Internet",
    "descripcion": "Instalación nueva",
    "estado": "abierto",
    "prioridad": "media",
    "fecha_creacion": "2025-10-30T10:00:00.000Z"
  }
]
```

### Obtener una solicitud específica
- **GET** `/solicitudes/:id`
- **Respuesta**: Detalles de la solicitud solicitada
```json
{
  "id": 1,
  "ciudadano": "Juan Pérez",
  "tipo_servicio": "Internet",
  "descripcion": "Instalación nueva",
  "estado": "abierto",
  "prioridad": "media",
  "fecha_creacion": "2025-10-30T10:00:00.000Z"
}
```

### Crear una nueva solicitud
- **POST** `/solicitudes`
- **Body**:
```json
{
  "ciudadano": "Juan Pérez",
  "tipo_servicio": "Internet",
  "descripcion": "Instalación nueva"
}
```
- **Respuesta**: La solicitud creada con todos sus campos

### Actualizar una solicitud
- **PUT** `/solicitudes/:id`
- **Body**:
```json
{
  "ciudadano": "Juan Pérez Actualizado",
  "tipo_servicio": "Telefonía",
  "descripcion": "Cambio de servicio"
}
```
- **Respuesta**: La solicitud actualizada

## Ejemplos de uso con cURL

### Obtener todas las solicitudes
```bash
curl http://localhost:3000/solicitudes
```

### Obtener una solicitud específica
```bash
curl http://localhost:3000/solicitudes/1
```

### Crear una nueva solicitud
```bash
curl -X POST http://localhost:3000/solicitudes \
  -H "Content-Type: application/json" \
  -d '{
    "ciudadano": "Juan Pérez",
    "tipo_servicio": "Internet",
    "descripcion": "Instalación nueva"
  }'
```

### Actualizar una solicitud
```bash
curl -X PUT http://localhost:3000/solicitudes/1 \
  -H "Content-Type: application/json" \
  -d '{
    "ciudadano": "Juan Pérez Actualizado",
    "tipo_servicio": "Telefonía",
    "descripcion": "Cambio de servicio"
  }'
```

## Estructura de la Base de Datos

La tabla `solicitudes` tiene los siguientes campos:

- `id`: Identificador único (autoincremental)
- `ciudadano`: Nombre del ciudadano que realiza la solicitud
- `tipo_servicio`: Tipo de servicio solicitado
- `descripcion`: Descripción detallada de la solicitud
- `estado`: Estado de la solicitud (por defecto: "abierto")
- `prioridad`: Prioridad de la solicitud (por defecto: "media")
- `fecha_creacion`: Fecha y hora de creación de la solicitud

## Notas

- El servidor utiliza SQLite como base de datos
- Todas las fechas se manejan en formato ISO 8601
- Los estados posibles son: "abierto", "en proceso", "cerrado"
- Las prioridades posibles son: "baja", "media", "alta"