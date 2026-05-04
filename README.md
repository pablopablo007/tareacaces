# Sistema de Vinculación CACES

Este es un sistema web completo (Frontend) para el registro de estudiantes, integrado con Supabase como backend (Base de Datos PostgreSQL + API REST).

## Estructura del Proyecto

- `index.html`: La interfaz principal (formulario de registro, vista de éxito, y tabla de registros recientes).
- `styles.css`: Estilos modernos y minimalistas, totalmente responsive.
- `app.js`: Lógica del frontend e integración con el cliente JS oficial de Supabase.
- `config.js`: Archivo para tus credenciales de Supabase.
- `database.sql`: Script SQL para crear la tabla y configurar las políticas de seguridad en Supabase.

## Pasos para Configurar (Supabase)

1. Ve a [Supabase](https://supabase.com) y crea un nuevo proyecto (o usa uno existente).
2. En el panel de Supabase, ve a la sección **SQL Editor**.
3. Copia el contenido del archivo `database.sql` de este proyecto, pégalo en el editor SQL de Supabase y presiona **Run** para ejecutarlo.
   - *Esto creará la tabla `registro_caces` y configurará las políticas de seguridad (RLS) para permitir inserciones y lecturas desde el frontend.*
4. Ve a la sección **Project Settings** (Configuración del proyecto) -> **API**.
5. Copia la `Project URL` (URL del proyecto) y la `anon public key` (Clave pública anónima).

## Pasos para Configurar (Frontend)

1. Abre el archivo `config.js` en tu editor de código.
2. Reemplaza los placeholders con los valores que copiaste de Supabase:
   ```javascript
   const SUPABASE_URL = 'https://tu-id-de-proyecto.supabase.co';
   const SUPABASE_ANON_KEY = 'eyJh...tu-token...';
   ```
3. ¡Listo! Abre el archivo `index.html` en tu navegador web para probar la aplicación.

## Características

- **Cero dependencias de build**: No necesitas Node.js, Webpack, Vite, etc. Simplemente abre el archivo HTML en cualquier navegador o súbelo a un hosting estático (GitHub Pages, Netlify, Vercel).
- **Diseño Moderno**: Interfaz limpia, minimalista y profesional.
- **Validaciones**: Formulario validado con HTML5 y JavaScript.
- **Feedback UI**: Estado de carga (loader en el botón) y mensajes de éxito/error.
- **Mini Dashboard**: Al registrar, muestra una confirmación con los detalles del estudiante, y permite ver la lista de los registros recientes almacenados en tiempo real.
- **Seguridad**: Se habilitó Row Level Security (RLS) en la base de datos.
