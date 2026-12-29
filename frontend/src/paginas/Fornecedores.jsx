import { useState, useEffect } from 'react';

function Fornecedores() {
    const [fornecedores, setFornecedores] = useState([]);
    const [form, setForm] = useState({
        nome: '', cnpj:'', endereco:'', telefone: '', email:'', contato:''
    });
    const [erros, setErros] = useState({});
    const [editandoId, setEditandoId] = useState(null);

async function carregar() {
    const resposta = await fetch('/api/fornecedores');
    setFornecedores(await resposta.json());
}

async function enviar(){
    const url = editandoId ? `/api/fornecedores/${editandoId}` : `/api/fornecedores`;
    const metodo = editandoId ? 'PUT' : 'POST';

    const resposta = await fetch(url, {
        method: metodo,
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form)
    });
    const dados = await resposta.json();
    if (resposta.status === 400) {
        setErros(dados.erros);
        return;
    }
    if (resposta.status === 409) {
        setErros({ cnpj: dados.erro } );
        return;
    }
    setErros({});
    alert(dados.mensagem);
    setEditandoId(null);
    setForm({
        nome: '',
        cnpj: '',
        endereco: '',
        telefone: '',
        email: '',
        contato: '',
    });
    carregar();
}

async function excluir(id) {
   if (!confirm('Excluir este fornecedor?')) return;

   const resposta = await fetch(`/api/fornecedores/${id}`, { method: 'DELETE' });
   const dados = await resposta.json();

   alert(dados.mensagem);
   carregar();
}

function editar(f) {
    setForm(f);
    setEditandoId(f.id);
}

useEffect(() => {
    carregar();
}, []);

return (
    <>
        <h1>Fornecedores</h1>
        <label>Nome da empresa
            <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
            <span>{erros.nome}</span>
        </label>
        <label>CNPJ
            <input value={form.cnpj} onChange={(e) => setForm({ ...form, cnpj: e.target.value })} />
            <span>{erros.cnpj}</span>
        </label>
        <label>Endereço
            <input value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} />
            <span>{erros.endereco}</span>
        </label>
        <label>Telefone
            <input value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
            <span>{erros.telefone}</span>
        </label>
        <label>E-mail
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <span>{erros.email}</span>
        </label>
        <label>Contato principal
            <input value={form.contato} onChange={(e) => setForm({ ...form, contato: e.target.value })} />
            <span>{erros.contato}</span>
        </label>      
        <button onClick={enviar} >{editandoId ? 'Salvar alterações': 'Cadastrar'}</button>       
        <ul>
            {fornecedores.map((f) => (
                <li key={f.id}>
                    {f.nome} ({f.cnpj})
                    <button onClick={() => editar(f)}>Editar</button>
                    <button onClick={() => excluir(f.id)}>Excluir</button>
                </li>
            ))}
        </ul>
    </>
);
}

export default Fornecedores;