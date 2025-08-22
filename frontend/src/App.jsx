// src/App.jsx
import React, { useState, useEffect } from 'react';

function App() {
  const [pessoas, setPessoas] = useState([]);
  const [nome, setNome] = useState('');
  const [nascimento, setNascimento] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  // Buscar pessoas ao carregar
  useEffect(() => {
    fetchPessoas();
  }, []);

  const fetchPessoas = async () => {
    try {
      const res = await fetch('http://localhost:8000/pessoas');
      const data = await res.json();
      setPessoas(data.pessoas);
    } catch (err) {
      alert('Erro ao carregar pessoas');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const novaPessoa = { nome_completo: nome, data_nascimento: nascimento, email, telefone };

    try {
      const res = await fetch('http://localhost:8000/pessoas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaPessoa),
      });

      if (res.ok) {
        alert('Cadastrado com sucesso!');
        setNome('');
        setNascimento('');
        setEmail('');
        setTelefone('');
        fetchPessoas(); // Atualiza a lista
      } else {
        alert('Erro ao cadastrar');
      }
    } catch (err) {
      alert('Erro de conexão com a API');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded shadow">
        <h1 className="text-2xl font-bold mb-6 text-center">Cadastro de Pessoas</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Nome Completo</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              className="w-full border border-gray-300 p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Data de Nascimento</label>
            <input
              type="date"
              value={nascimento}
              onChange={(e) => setNascimento(e.target.value)}
              required
              className="w-full border border-gray-300 p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 p-2 rounded mt-1"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Telefone</label>
            <input
              type="text"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              required
              className="w-full border border-gray-300 p-2 rounded mt-1"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Cadastrar
          </button>
        </form>

        {/* Lista de pessoas */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Pessoas Cadastradas</h2>
          {pessoas.length === 0 ? (
            <p className="text-gray-500">Nenhuma pessoa cadastrada.</p>
          ) : (
            <ul className="space-y-2">
              {pessoas.map((p) => (
                <li key={p.id} className="border p-3 rounded bg-gray-50">
                  <strong>{p.nome_completo}</strong> - {p.data_nascimento} - {p.email} - {p.telefone}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;