import PageHeader from '../components/PageHeader.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';

function Login() {
  usePageTitle('Ingresar');

  return (
    <PageHeader title="Ingresar" description="Inicia sesión para guardar especies en tu libreta." />
  );
}

export default Login;
