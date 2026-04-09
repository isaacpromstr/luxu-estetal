# Specification: Favorites List Screen (Saved Homes)

## Overview
Implementar la página "Saved Homes" en la ruta `/saved`, donde los usuarios autenticados podrán visualizar y gestionar las propiedades que han marcado como favoritas. El sistema debe garantizar que cada usuario tenga su propia lista privada y persistente en la base de datos (Supabase).

## Functional Requirements
1.  **Autenticación Obligatoria**: Solo los usuarios que hayan iniciado sesión pueden acceder a esta sección y marcar favoritos.
2.  **Persistencia en Supabase**: Los favoritos deben guardarse en una tabla relacional vinculando el ID del usuario con el ID de la propiedad.
3.  **Gestión de Favoritos**:
    *   Permitir marcar/desmarcar propiedades como favoritas desde cualquier parte de la aplicación (Home, Detalle de Propiedad).
    *   Permitir eliminar propiedades de la lista directamente desde la pantalla `/saved`.
4.  **Organización y Visualización**:
    *   **Filtrado**: Opción para filtrar entre propiedades en venta (Buy) y en renta (Rent).
    *   **Ordenación**: Ordenar por fecha de adición.
    *   **Vistas**: Alternar entre cuadrícula (Grid) y lista (List).
5.  **Estado Vacío**: Mostrar el mensaje "no tienes favoritos aun busca alguna que te guste y guardala aqui para mas tarde" con un botón de acción hacia la búsqueda global.

## Acceptance Criteria
- [ ] La página `/saved` carga correctamente solo si el usuario está autenticado (redirigir al login si no lo está).
- [ ] Al marcar un corazón en una propiedad, esta aparece inmediatamente en `/saved`.
- [ ] Al desmarcar el corazón en `/saved`, la propiedad desaparece de la lista.
- [ ] La lista es única por usuario; el usuario A no puede ver los favoritos del usuario B.
- [ ] El toggle de vista (Grid/List) funciona sin recargar la página.

## Technical Requirements
- **Base de Datos**: Crear tabla `favorites` con columnas `user_id` (UUID) y `property_id` (UUID/Text).
- **Frontend**: Reutilizar el componente `PropertyCard` añadiendo la lógica de estado para el icono de favorito.
- **API**: Implementar endpoints/hooks para `getFavorites`, `addFavorite` y `removeFavorite`.

## Out of Scope
- Compartir listas de favoritos con terceros.
- Comparativa avanzada de propiedades favoritas.
