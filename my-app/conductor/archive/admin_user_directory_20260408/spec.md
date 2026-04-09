# Specification: Admin User Directory & Management

## Overview
Crear un panel exclusivo de gestión de usuarios accesible solo para el propietario (`isaac.jz2007@gmail.com`) y administradores con permisos limitados. Este panel permitirá supervisar a todos los usuarios autenticados, ver sus estadísticas de rendimiento (propiedades, ventas) y gestionar sus roles o estados de cuenta (incluyendo la suspensión).

## Functional Requirements
1.  **Acceso Restringido:**
    -   Solo el propietario (Isaac) tiene acceso total.
    -   Administradores pueden acceder pero no pueden modificar roles de otros administradores (solo agentes a viewers).
2.  **Visualización de Usuarios (4 Secciones):**
    -   **Administradores:** Gestión global.
    -   **Agentes y Brokers:** Gestión de propiedades y ventas.
    -   **Reparadores:** Soporte técnico y mantenimiento.
    -   **Viewers / Otros:** Usuarios generales.
3.  **Detalles del Usuario:**
    -   ID único (inalterable).
    -   Nombre, Correo, Estado (Conectado/Desconectado).
    -   Estadísticas: Número de propiedades listadas, monto total vendido.
4.  **Buscador Global:**
    -   Filtro en tiempo real por **nombre** o **ID** del usuario.
5.  **Gestión de Roles:**
    -   Asignación de roles: Administrador, Agente, Broker, Reparador, Viewer.
    -   **Suspensión de cuenta:** Opción para marcar a un usuario como "Suspendido".
6.  **Experiencia del Usuario Suspendido:**
    -   Si un usuario está suspendido, al iniciar sesión solo verá un mensaje indicando su estado.
    -   Botón de contacto directo por Gmail a `negrazo22220@gmail.com`.

## Acceptance Criteria
- [ ] Solo el propietario y administradores pueden entrar a la ruta `/dashboard/users`.
- [ ] El propietario puede cambiar cualquier rol.
- [ ] Los administradores solo pueden cambiar roles de Agente a Viewer.
- [ ] Las 4 secciones se muestran correctamente con la lista de usuarios correspondiente.
- [ ] El buscador funciona en todas las secciones de usuarios simultáneamente.
- [ ] El estado de suspensión bloquea el acceso a todas las demás funciones de la web.

## Out of Scope
- Gestión de pagos o comisiones automáticas.
- Chat interno entre administrador y usuario.
