-- Script SQL para criação do banco de dados Kanban

CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE
);

CREATE TABLE tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    descricao TEXT NOT NULL,
    setor VARCHAR(120) NOT NULL,
    prioridade VARCHAR(10) NOT NULL CHECK (prioridade IN ('baixa','media','alta')),
    data_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(10) NOT NULL CHECK (status IN ('a fazer','fazendo','pronto')),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Inserts de exemplo
INSERT INTO users (nome, email) VALUES ('Maria Silva', 'maria@empresa.com');
INSERT INTO users (nome, email) VALUES ('João Souza', 'joao@empresa.com');

INSERT INTO tasks (user_id, descricao, setor, prioridade, status) VALUES (1, 'Revisar estoque de farinha', 'Produção', 'alta', 'a fazer');
INSERT INTO tasks (user_id, descricao, setor, prioridade, status) VALUES (2, 'Atualizar planilha de vendas', 'Comercial', 'media', 'fazendo');
