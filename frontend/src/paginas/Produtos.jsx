import { useState, useEffect } from 'react';

function Produtos() {
    const [produtos, setProdutos] = useState ([]);

    async function carregar(){
        const resposta = await fetch('/api/produtos');
        setProdutos(await resposta.json());
    }
    
    useEffect(() => {
        carregar();
    }, []);

    return (
        <>
            <h1>Produtos</h1>
            <ul>
            {produtos.map((p) => (
                <li key={p.id}>
                    {p.nome} ({p.quantidade})                    
                </li>
            ))}
          </ul>
        </>
    )
}

export default Produtos;
