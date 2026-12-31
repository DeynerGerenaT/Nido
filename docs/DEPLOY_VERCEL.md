# Despliegue de NIDO en Vercel

## Configuración del proyecto
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`
- Root directory: `./`

## Variables de entorno
Configurar en Vercel para Production, Preview y Development:
- `VITE_SUPABASE_URL`: URL del proyecto Nido.
- `VITE_SUPABASE_ANON_KEY`: clave publishable/anon del proyecto.

No configurar `service_role` en el frontend ni en variables con prefijo `VITE_`.

## Supabase Auth
Añadir el dominio de producción de Vercel y los dominios de preview autorizados a Site URL / Redirect URLs en Supabase Auth. Confirmar el redirect de recuperación de contraseña.

## Verificación posterior
1. Confirmar que el build de Vercel termina correctamente.
2. Probar registro, confirmación de correo, inicio y recuperación.
3. Probar creación de hogar con dos usuarios diferentes y verificar aislamiento RLS.
4. Configurar dominio personalizado después de validar Preview.
