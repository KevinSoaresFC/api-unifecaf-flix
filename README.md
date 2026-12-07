# 🎬 API de Filmes — UniFECAF Flix

API RESTful desenvolvida em **Node.js** com **Express** e banco de dados relacional **MySQL**, seguindo a arquitetura **MVC (Model-View-Controller)** para disponibilizar o catálogo de filmes da plataforma **UniFECAF Flix**.

---

## 🚀 Tecnologias Utilizadas

* **Node.js** — Ambiente de execução JavaScript no back-end
* **Express** — Framework para gerenciamento de rotas e middlewares HTTP
* **MySQL (`mysql2/promise`)** — Banco de dados relacional e conexão assíncrona via pool
* **Dotenv** — Gerenciamento seguro de variáveis de ambiente
* **CORS** — Liberação de acesso para integrações externas
* **Nodemon** — Reinicialização automática do servidor em ambiente de desenvolvimento

---

## 📂 Estrutura de Pastas (Padrão MVC)

```text
api-unifecaf-flix/
├── database/
│   └── scriptSQL.sql          # Script de criação do banco, tabelas e dados iniciais
├── prints_postman/            # Evidências dos testes realizados no Postman
├── src/
│   ├── config/
│   │   └── database.js        # Configuração do pool de conexões com o MySQL
│   ├── controllers/
│   │   └── filmeController.js # Validações de entrada, regras e retornos HTTP
│   ├── models/
│   │   └── filmeModel.js      # Consultas SQL parametrizadas na tabela tbl_filme
│   ├── routes/
│   │   └── filmeRoutes.js     # Definição das rotas REST versionadas (v1)
│   └── app.js                 # Ponto de entrada do servidor Express
├── .env.example               # Modelo de configuração das variáveis de ambiente
├── .gitignore                 # Arquivos ignorados pelo Git (node_modules e .env)
├── package.json               # Dependências e scripts de execução
└── README.md                  # Documentação do projeto