import PageHeader from '../components/PageHeader.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';

function Notebook() {
  usePageTitle('Mi libreta');

  return (
    <PageHeader
      title="Mi libreta"
      description="Las especies que guardes aparecerán aquí para que las encuentres fácilmente."
    />
  );
}

export default Notebook;
