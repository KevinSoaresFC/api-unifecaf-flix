CREATE DATABASE IF NOT EXISTS db_locadora_filme_ds2t_25_2;

USE db_locadora_filme_ds2t_25_2;

CREATE TABLE tbl_filme (
    id              INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    nome            VARCHAR(100) NOT NULL,
    sinopse         TEXT,
    data_lancamento DATE,
    duracao         TIME NOT NULL,
    orcamento       DECIMAL(11,2) NOT NULL,
    trailer         VARCHAR(200),
    capa            VARCHAR(200) NOT NULL
);

CREATE TABLE tbl_genero (
    id              INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    nome            VARCHAR(100) NOT NULL
);

INSERT INTO tbl_filme (
    nome,
    sinopse,
    data_lancamento,
    duracao,
    orcamento,
    trailer,
    capa
) VALUES (
    'Quarteto Fantástico: Primeiros Passos',
    'Quarteto Fantástico: Primeiros Passos é o futuro filme da Marvel baseado nos famosos quadrinhos lançados no ano de 1961 por Stan Lee e Jack Kirby. A história acompanha um grupo de astronautas que passam por uma tempestade de raios cósmicos durante seu voo experimental. Ao voltar para Terra, os tripulantes descobrem que possuíam novas e bizarras habilidades.',
    '2025-06-25',
    '01:55',
    150000.00,
    'https://br.web.img3.acsta.net/c_310_420/img/57/e0/57e051a8f6184b1a6ea14854e191817c.jpg',
    'https://br.web.img3.acsta.net/c_310_420/img/57/e0/57e051a8f6184b1a6ea14854e191817c.jpg'
);

INSERT INTO tbl_filme (
    nome,
    sinopse,
    data_lancamento,
    duracao,
    orcamento,
    trailer,
    capa
) VALUES (
    'Rocky, um Lutador',
    'Rocky Balboa (Sylvester Stallone), um lutador de boxe medíocre que trabalha como "cobrador" de um agiota, tem a chance de enfrentar Apollo Creed (Carl Weathers), o campeão mundial dos pesos-pesados, que teve a idéia de dar oportunidade a um desconhecido como um golpe publicário. Mas Rocky decide treinar de modo intensivo, sonhando apenas em terminar a luta sem ter sido nocauteado pelo campeão.',
    '1977-01-07',
    '01:59',
    150000.00,
    'https://br.web.img2.acsta.net/c_310_420/medias/nmedia/18/76/06/82/19305486.jpg',
    'https://br.web.img2.acsta.net/c_310_420/medias/nmedia/18/76/06/82/19305486.jpg'
);

SELECT * FROM tbl_filme;