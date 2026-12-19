# Ka'aguy · Biodiversidad del Paraguay

[![Revisión del código](https://github.com/anibalsilva13/kaaguy/actions/workflows/ci.yml/badge.svg)](https://github.com/anibalsilva13/kaaguy/actions/workflows/ci.yml)

Aplicación web para explorar la fauna y la flora del Paraguay con datos reales de la comunidad de [iNaturalist](https://www.inaturalist.org/). _Ka'aguy_ significa «monte» o «bosque» en guaraní.

## Funcionalidades

- **Inicio** (`/`): buscador, especie emblemática y accesos a cada grupo (aves, mamíferos, plantas y más) con su cantidad de especies.
- **Explorar** (`/explorar`): más de 4.000 especies registradas en Paraguay, con filtro por grupo, búsqueda por nombre y paginación. Los filtros quedan en la URL (por ejemplo, `/explorar?grupo=aves&pagina=2`), así que se pueden compartir.
- **Ficha de cada especie** (`/especie/:id`): galería de fotos con su autor y licencia, estado de conservación (UICN), registros en Paraguay, descripción y clasificación científica.
- **Ingreso de demostración** (`/ingresar`): formulario con validación; la sesión se recuerda en el navegador.
- **Mi libreta** (`/mi-libreta`): ruta protegida para guardar las especies favoritas.
- **Página 404** para las direcciones que no existen.
- **Diseño adaptable** a celular, tableta y computadora.

## Tecnologías

| Tecnología                                                 | Para qué se usa                                                            |
| ---------------------------------------------------------- | -------------------------------------------------------------------------- |
| [React 19](https://react.dev/)                             | Interfaz con componentes y hooks                                           |
| [Vite 8](https://vite.dev/)                                | Servidor de desarrollo y versión de producción                             |
| [React Router 7](https://reactrouter.com/)                 | Rutas, parámetros de URL y ruta protegida                                  |
| CSS Modules                                                | Estilos aislados por componente, con variables CSS para colores y espacios |
| [API de iNaturalist](https://api.inaturalist.org/v1/docs/) | Especies, fotos y registros (pública, sin clave)                           |
| ESLint y Prettier                                          | Calidad y formato del código                                               |
| GitHub Actions                                             | Revisión automática (lint, formato y build) en cada Pull Request           |

## Conceptos de React aplicados

| Concepto                 | Dónde se usa                                                                                        |
| ------------------------ | --------------------------------------------------------------------------------------------------- |
| `useState` y `useEffect` | `useFetch`, `PhotoGallery` y `Login`                                                                |
| Hooks personalizados     | `useFetch`, `useAuth`, `useNotebook` y `usePageTitle`                                               |
| Context                  | `AuthProvider` y `useAuth` comparten la sesión con toda la app                                      |
| React Router             | `AppRoutes`, `MainLayout` con `<Outlet />`, `useParams` en la ficha y `useSearchParams` en Explorar |
| Ruta protegida           | `ProtectedRoute` lleva a «Ingresar» y después vuelve a la página pedida                             |
| API con carga y errores  | `useFetch` junto con `Loader` y `StatusMessage`                                                     |
| Carga diferida           | `React.lazy` y `Suspense`: cada página se descarga recién cuando se visita                          |
| CSS Modules              | Un archivo `.module.css` por componente                                                             |

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org/) 22.13 o superior.

```bash
git clone https://github.com/anibalsilva13/kaaguy.git
cd kaaguy
npm install
npm run dev
```

Después abre <http://localhost:5173>. No hace falta configurar claves: la API de iNaturalist es pública.

## Estructura del proyecto

```text
src/
├── assets/       Logo de la app
├── components/   Piezas reutilizables: Navbar, Footer, SpeciesCard, Pagination…
├── hooks/        Hooks propios: useFetch, useAuth, useNotebook y usePageTitle
├── layouts/      MainLayout: barra de navegación, contenido y pie de página
├── pages/        Una página por ruta: Home, Explore, SpeciesDetail, Login…
├── routes/       AppRoutes y ProtectedRoute
├── services/     Conexión con iNaturalist, grupos de especies y estados de la UICN
├── styles/       Variables de diseño y estilos globales
├── App.jsx
└── main.jsx
```

## Datos y créditos

- **Datos:** [API de iNaturalist](https://api.inaturalist.org/v1/docs/), solo con registros del Paraguay en «grado de investigación», es decir, verificados por la comunidad.
- **Fotos:** solo las que tienen licencia Creative Commons. Cada foto muestra su autor y su licencia.
- **Descripciones:** Wikipedia, a través de iNaturalist.

## Limitaciones y próximos pasos

- El ingreso es una **demostración**: no hay servidor, las contraseñas no se guardan y la sesión vive en el navegador (`localStorage`).
- La libreta también se guarda en el navegador: es una por navegador, no por usuario.
- Próximos pasos: un backend con usuarios reales, la libreta en la nube y pruebas automáticas.

## Autor

Desarrollado por **Anibal Silva** ([anibalsilva13](https://github.com/anibalsilva13)) como Proyecto Frontend Integrador del curso React Full Stack de Grupo IDT.
