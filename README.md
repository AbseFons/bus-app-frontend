# Bus Frontend - Reto Técnico FullStack 

Aplicación frontend desarrollada con React, Vite y TypeScript para la visualización y consumo de la API de buses.

---------------------------------------------------------
1. FUNCIONALIDADES
---------------------------------------------------------
* Listado de buses: Visualización en tabla con paginación.
* Detalle de bus: Consulta de información específica por ID.
* Consumo de API: Integración con endpoints REST del backend.
* Manejo de estado: Uso de hooks (`useState`, `useEffect`).
* Experiencia de usuario: Interfaz simple y clara para navegación.

---------------------------------------------------------
2. TECNOLOGÍAS UTILIZADAS
---------------------------------------------------------
* React 18+
* TypeScript
* Vite
* Fetch API

---------------------------------------------------------
3. ESTRUCTURA DEL PROYECTO
---------------------------------------------------------
* components: Componentes reutilizables de la interfaz.
* services: Funciones para consumo de la API.
* types: Definición de interfaces TypeScript.
* App.tsx: Componente principal de la aplicación.

---------------------------------------------------------
4. REQUISITOS PREVIOS
---------------------------------------------------------
* Node.js 18 o superior.
* npm o yarn.

---------------------------------------------------------
5. CONFIGURACIÓN Y EJECUCIÓN
---------------------------------------------------------

Instalar dependencias:
'$ npm install'

Ejecutar la aplicación:
'$ npm run dev'

La aplicación estará disponible en:
http://localhost:5173

---------------------------------------------------------
6. CONFIGURACIÓN DE BACKEND
---------------------------------------------------------
Este frontend consume la API en:

http://localhost:8080

IMPORTANTE:
Asegurarse de que el backend esté ejecutándose antes de iniciar el frontend.

---------------------------------------------------------
7. SEGURIDAD
---------------------------------------------------------
El frontend consume endpoints protegidos con autenticación básica configurada en el backend.

Credenciales de prueba:
- Usuario: admin
- Contraseña: 123456

---------------------------------------------------------
8. AUTOR
---------------------------------------------------------
Abner Fonseca