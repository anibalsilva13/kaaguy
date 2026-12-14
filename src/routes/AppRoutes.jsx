import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import Home from '../pages/Home.jsx';
import Explore from '../pages/Explore.jsx';
import SpeciesDetail from '../pages/SpeciesDetail.jsx';
import Notebook from '../pages/Notebook.jsx';
import Login from '../pages/Login.jsx';
import NotFound from '../pages/NotFound.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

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
