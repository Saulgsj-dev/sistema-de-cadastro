# backend/main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware  # ← Importe aqui
from pydantic import BaseModel
import psycopg2
from psycopg2.extras import RealDictCursor  # Para retornar dicionários
import os
from dotenv import load_dotenv

# Carrega as variáveis de ambiente do .env
load_dotenv()

app = FastAPI(title="API de Cadastro de Pessoas")

# ✅ Adicione o CORS aqui
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Frontend React
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modelo Pydantic para validar os dados
class Pessoa(BaseModel):
    nome_completo: str
    data_nascimento: str  # Formato: YYYY-MM-DD
    email: str
    telefone: str

# Função para conectar ao banco
def conectar():
    try:
        conn = psycopg2.connect(
            host=os.getenv("DB_HOST", "localhost"),
            database=os.getenv("DB_NAME"),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASS"),
            port=os.getenv("DB_PORT", "5432"),
            cursor_factory=RealDictCursor  # Retorna linhas como dicionários
        )
        return conn
    except Exception as e:
        raise Exception(f"Erro ao conectar ao banco: {e}")

# Rota de teste
@app.get("/")
def home():
    return {"mensagem": "API está rodando! Use /pessoas para ver os cadastros."}

# Listar todas as pessoas
@app.get("/pessoas")
def listar_pessoas():
    try:
        conn = conectar()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM pessoas ORDER BY id;")
        pessoas = cursor.fetchall()
        cursor.close()
        conn.close()
        # Converte cada linha para dicionário (por causa do RealDictCursor)
        return {"pessoas": [dict(pessoa) for pessoa in pessoas]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro ao buscar pessoas: {e}")

# Cadastrar uma nova pessoa
@app.post("/pessoas")
def criar_pessoa(pessoa: Pessoa):
    try:
        conn = conectar()
        cursor = conn.cursor()
        cursor.execute(
            """
            INSERT INTO pessoas (nome_completo, data_nascimento, email, telefone)
            VALUES (%s, %s, %s, %s)
            RETURNING id;
            """,
            (pessoa.nome_completo, pessoa.data_nascimento, pessoa.email, pessoa.telefone)
        )
        novo_id = cursor.fetchone()["id"]
        conn.commit()
        cursor.close()
        conn.close()
        return {"mensagem": "Pessoa cadastrada com sucesso!", "id": novo_id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro ao cadastrar: {e}")