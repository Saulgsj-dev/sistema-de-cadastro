# 📝 Projeto de Cadastro de Pessoas

Um sistema simples de cadastro com **frontend em React (Vite + Tailwind CSS)** e **backend em Python (FastAPI + PostgreSQL)**.

Permite cadastrar e listar pessoas com:
- Nome completo
- Data de nascimento
- Email
- Telefone

---

## 🧰 Tecnologias Utilizadas

| Parte       | Tecnologia               |
|-----------|--------------------------|
| Frontend  | React, Vite, Tailwind CSS |
| Backend   | Python, FastAPI           |
| Banco     | PostgreSQL                |
| Comunicação | HTTP + CORS            |

---

## 📁 Estrutura do Projeto

profile
Qwen3-235B-A22B-2507
2:24 pm
Claro! Aqui está o conteúdo do arquivo README.md pronto para copiar e colar. É só selecionar tudo abaixo, copiar (Ctrl+C) e colar (Ctrl+V) em um novo arquivo chamado README.md na pasta principal do seu projeto.

markdown



⌄
⌄
⌄
# 📝 Projeto de Cadastro de Pessoas

Um sistema simples de cadastro com **frontend em React (Vite + Tailwind CSS)** e **backend em Python (FastAPI + PostgreSQL)**.

Permite cadastrar e listar pessoas com:
- Nome completo
- Data de nascimento
- Email
- Telefone

---

## 🧰 Tecnologias Utilizadas

| Parte       | Tecnologia               |
|-----------|--------------------------|
| Frontend  | React, Vite, Tailwind CSS |
| Backend   | Python, FastAPI           |
| Banco     | PostgreSQL                |
| Comunicação | HTTP + CORS            |

---

## 📁 Estrutura do Projeto

projeto-cadastro/
├── backend/ # API com FastAPI e PostgreSQL
│ ├── main.py # Rotas da API
│ ├── database.py # Criação da tabela
│ ├── .env # Variáveis de ambiente
│ ├── requirements.txt # Dependências Python
│ └── venv/ # Ambiente virtual (não versione)
│
├── frontend/ # Interface com React
│ ├── src/
│ │ └── App.jsx # Formulário e lista
│ ├── index.html
│ ├── tailwind.config.js
│ └── package.json
│
└── README.md # Este arquivo


---

## 🚀 Como Executar o Projeto

### 1. Pré-requisitos

- [Python 3.8+](https://www.python.org/downloads/)
- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/download/) instalado e rodando
- `pip`, `npm` e `psql` disponíveis no terminal

---

### 2. Criar o banco de dados no PostgreSQL

Abra o terminal e entre no `psql`:

```bash
psql -U seu_usuario


Crie o banco de dados:
CREATE DATABASE meu_cadastro;

Substitua meu_cadastro pelo nome que quiser, mas atualize no .env. 
Saia com \q.

 Configurar o Backend (Python)
 cd backend
 python -m venv venv

  Criar ambiente virtual 
 python -m venv venv 

 No Windows:
 venv\Scripts\activate

No Linux/Mac:
source venv/bin/activate

Instalar dependências
pip install fastapi uvicorn psycopg2-binary python-dotenv

Configurar variáveis de ambiente
Crie o arquivo .env dentro da pasta backend/:

DB_NAME=meu_cadastro
DB_USER=postgres        # ← seu usuário do PostgreSQL
DB_PASS=minhasenha      # ← sua senha do PostgreSQL
DB_HOST=localhost
DB_PORT=5432

⚠️ Altere DB_USER e DB_PASS conforme seu PostgreSQL. 

Criar a tabela no banco
Execute uma vez para criar a tabela pessoas:

python database.py

Se tudo der certo, verá:
✅ Tabela 'pessoas' criada ou já existe.

 Iniciar o backend
 uvicorn main:app --reload

 A API estará disponível em: http://localhost:8000

Teste: http://localhost:8000/pessoas → deve retornar {"pessoas": []}


 Configurar o Frontend (React)
Abra outro terminal e volte para a pasta principal:

cd ..
cd frontend

Instalar dependências
npm install

Iniciar o frontend
npm run dev

O site abrirá em: http://localhost:5173

🌐 Como funciona?
O frontend (React) faz requisições para o backend (FastAPI).
O backend salva e busca dados no PostgreSQL.
O CORS foi configurado para permitir acesso do localhost:5173 ao localhost:8000.
🛠️ Solução de Problemas Comuns
🔴 Erro de CORS
Se aparecer:

"has been blocked by CORS policy" 




