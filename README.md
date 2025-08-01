# Santa Platána - Joyería Artesanal de Lujo

## 🔐 Configuración de Administrador

### Credenciales de Acceso
- **Email:** `admin@santaplatana.mx`
- **Contraseña:** `SantaPlatana2024!`

### Configuración Manual (Si es necesario)

Si las credenciales no funcionan automáticamente, sigue estos pasos:

1. **Ve al Dashboard de Supabase**
   - Abre tu proyecto en [supabase.com](https://supabase.com)
   - Ve a la sección "Authentication" > "Users"

2. **Crear Usuario Manualmente**
   - Haz clic en "Add user"
   - Email: `admin@santaplatana.mx`
   - Contraseña: `SantaPlatana2024!`
   - Confirma el email automáticamente

3. **Verificar Tabla admin_users**
   - Ve a "Table Editor" > "admin_users"
   - Asegúrate de que existe un registro con el ID del usuario creado
   - Si no existe, agrégalo manualmente:
     ```sql
     INSERT INTO admin_users (id, username, role)
     VALUES ('[USER_ID_FROM_AUTH]', 'admin', 'super_admin');
     ```

### Uso de la Aplicación

1. **Acceso Público**
   - Landing page con productos destacados
   - Catálogo completo con filtros
   - Carrito de compras
   - Checkout con WhatsApp

2. **Panel de Administración**
   - Gestión completa de productos
   - Subida de imágenes
   - Control de inventario
   - Estadísticas básicas

## 🚀 Tecnologías

- **Frontend:** React + TypeScript + Tailwind CSS
- **Backend:** Supabase (PostgreSQL + Auth + Storage)
- **Deployment:** Netlify
- **Icons:** Lucide React

## 📱 Características

- ✅ Diseño responsive y mobile-first
- ✅ Autenticación segura
- ✅ Base de datos en tiempo real
- ✅ Gestión de productos completa
- ✅ Carrito de compras persistente
- ✅ Integración con WhatsApp
- ✅ Optimizado para SEO

---

**Desarrollado con ❤️ para Santa Platána**