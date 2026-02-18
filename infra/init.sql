CREATE TABLE Contatos (
    id_contato SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(16) UNIQUE,
    email VARCHAR(50) UNIQUE,
    endereco VARCHAR(75),
    aniversario DATE
);


INSERT INTO Contatos (nome, telefone, email, endereco, aniversario) VALUES
('Ana Silva', '11987654321', 'ana.silva@email.com', 'Rua das  Flores, 123 - São Paulo', '1990-05-12'),
('Bruno Costa', '21976543210', 'bruno.costa@email.com', 'Av. Atlântica,  456 - Rio de Janeiro', '1985-11-23'),
('Carla Souza', '31965432109', 'carla.souza@email.com', 'Rua Minas Gerais , 789 - Belo Horizonte', '1992-07-30'),
('Diego Pereira', '41954321098', 'diego.pereira@email.com.', 'Rua Paraná, 321 - Curitiba', '1988-03-15'),
('Eduarda Lima', '51943210987', 'eduarda.lima@email.com', 'Av. Ipiranga, 654 - Porto Alegre', '1995-09-05'),
('Fernando Alves', '61932109876', 'fernando.alves@email.com', 'Rua Brasília, 987 - Brasília', '1983-12-01'),
('Gabriela Rocha', '71921098765', 'gabriela.rocha@email.com', 'Rua Bahia, 147 - Salvador', '1991-04-18'),
('Henrique Martins', '81910987654', 'henrique.martins@email.com', 'Av. Recife , 258 - Recife', '1987-06-22'),
('Isabela Fernandes', '91909876543', 'isabela.fernandes@email.com', 'Rua  Ceará, 369 - Fortaleza', '1994-02-10'),
('João Oliveira', '11912345678', 'joao.oliveira@email..com', 'Rua Paulista, 741 - São Paulo', '1989-08-27');

ALTER TABLE Contatos ADD COLUMN situao BOOLEAN NOT NULL DEFAULT TRUE;
