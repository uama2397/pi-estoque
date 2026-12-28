import { Routes, Route, Link } from 'react-router';
import Fornecedores from './paginas/Fornecedores.jsx';

function Produtos(){
  return <h1>Produtos</h1>;
}

function Associacoes(){
  return <h1>Associação Produto/Fornecedor</h1>;
}

function App() {
  return(
    <>
      <nav>
        <Link to="/">Produtos</Link> | {' '}
        <Link to="/fornecedores">Fornecedores</Link> |{' '}
        <Link to="/associacoes">Associação</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Produtos />} />
        <Route path="/fornecedores" element={<Fornecedores />} />
        <Route path="/associacoes" element={<Associacoes />} />
      </Routes>
    </>
  );
}

export default App;