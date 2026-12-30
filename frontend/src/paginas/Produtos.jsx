import { useState, useEffect } from 'react';

const categorias = ['Papelaria', 'Alimentos', 'Limpeza', 'Eletrônicos', 'Outro'];

function Produtos() {
    const [produtos, setProdutos] = useState ([]);
    const [form, setForm] = useState({
        nome: '', codigo_barras: '', descricao: '', quantidade: '', categoria: '', validade: '', preco: ''
    });
    const [erros, setErros] = useState({});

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
            <label>Nome do Produto
                <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
                <span>{erros.nome}</span>
            </label>
            <label>Descrição
                <input value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value})} />
                <span>{erros.descricao}</span>
            </label>
            <label>Categoria
                <select value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value})}>
                    <option value="">Selecione...</option>
                    {categorias.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                </select>
            </label>
            <label> Quantidade em estoque
                <input type="number" value={form.quantidade} onChange={(e) => setForm({ ...form, quantidade: e.target.value})} />
                <span>{erros.quantidade}</span>
            </label>
            <label>Código de Barras
                <input value={form.codigo_barras} onChange={(e) => setForm({...form, codigo_barras: e.target.value})} />
                <span>{erros.codigo_barras}</span>
            </label>
            <label>Preço
                <input type="number" step="0.01" value={form.preco} onChange={(e) => setForm({...form, preco: e.target.value})} />
                <span>{erros.preco}</span>
            </label>
            <label>Validade
                <input type="date" value={form.validade} onChange={(e) => setForm({ ...form, validade: e.target.value})} />
                <span>{erros.validade}</span>
            </label>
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
