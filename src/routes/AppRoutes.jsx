import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

// Carga diferida: cada página se descarga recién cuando alguien la visita.
// Con import() entre paréntesis, Vite guarda cada página en su propio archivo de JavaScript.
const Home = lazy(() => import('../pages/Home.jsx'));
const Explore = lazy(() => import('../pages/Explore.jsx'));
const SpeciesDetail = lazy(() => import('../pages/SpeciesDetail.jsx'));
const Notebook = lazy(() => import('../pages/Notebook.jsx'));
const Login = lazy(() => import('../pages/Login.jsx'));
const NotFound = lazy(() => import('../pages/NotFound.jsx'));

function AppRoutes() {
  return (
    <Routes>
      {/* Ruta de layout: todas las páginas comparten el Navbar y el Footer. */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="explorar" element={<Explore />} />
        <Route path="especie/:id" element={<SpeciesDetail />} />
        {/* Ruta protegida: "Mi libreta" solo se ve con la sesión iniciada. */}
        <Route
          path="mi-libreta"
          element={
            <ProtectedRoute>
              <Notebook />
            </ProtectedRoute>
          }
        />
        <Route path="ingresar" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
