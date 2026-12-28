import { useState, useEffect } from 'react';

function Fornecedores() {
    const [fornecedores, setFornecedores] = useState([]);

async function carregar() {
    const resposta = await fetch('/api/fornecedores');
    setFornecedores(await resposta.json());
}

useEffect(() => {
    carregar();
}, []);

return (
    <>
        <h1>Fornecedores</h1>
        <ul>
            {fornecedores.map((f) => (
                <li key={f.id}>{f.nome} ({f.cnpj})</li>
            ))}
        </ul>
    </>
);
}

export default Fornecedores;