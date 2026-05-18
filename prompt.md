# Melhoria na interface

## Modelagem de dados

### Entidade User

| COLUNA    | TIPO     |
| --------- | -------- |
| id        | text PK  |
| name      | text     |
| email     | text     |
| image     | text     |
| createdAt | timestap |
| updatedAt | timestap |

Um **user** pode ter um **Member** referenciando

### Entidade Member

| COLUNA       | TIPO     |
| ------------ | -------- |
| id           | uuid PK  |
| surname      | text     |
| birth_date   | text     |
| phone        | text     |
| address      | text     |
| postal_code  | text     |
| adversary_id | uuid FK  |
| createdAt    | timestap |
| updatedAt    | timestap |

Um **Member** deve estar relacionado a um **User** onde o **Member** depende totalmente de um **User**.
Um **Member** pode ter uma ou mais **Social Media**.

### Entidade Social Media

| COLUNA    | TIPO     |
| --------- | -------- |
| id        | uuid PK  |
| name      | text     |
| link      | text     |
| createdAt | timestap |
| updatedAt | timestap |

Um **Social Media** pode pertencer a vários **Members** onde o **Social Media** depende totalmente de um **Member**.

### Entidade Player

| COLUNA      | TIPO          |
| ----------- | ------------- |
| id          | uuid PK       |
| position    | text          |
| domain_foot | enum FootEnum |
| kit_number  | uuid FK       |
| createdAt   | timestap      |
| updatedAt   | timestap      |

Um **Player** pertence à um e somente um **Member** onde o **Player** depende totalmente da existencia de um **Member**.

um **Player** pode ter somente uma **Position**.

### Entidade Position

| COLUNA    | TIPO     |
| --------- | -------- |
| id        | uuid PK  |
| name      | text     |
| slug      | text     |
| createdAt | timestap |
| updatedAt | timestap |

Um **Position** pode pertencer a vários **Players**.

### Entidade Adversary

| COLUNA           | TIPO     |
| ---------------- | -------- |
| id               | uuid PK  |
| team_name        | text     |
| logo_url         | text     |
| team_address     | text     |
| team_postal_code | text     |
| createdAt        | timestap |
| updatedAt        | timestap |

Um **Adversary** tem apenas um **Member** como president e depende totalmente de um **Member**

### Entidade Event

| COLUNA            | TIPO               |
| ----------------- | ------------------ |
| id                | uuid PK            |
| name              | text               |
| description       | text               |
| score             | number             |
| scored            | number             |
| date              | date               |
| hour              | text               |
| address           | text               |
| participant_limit | text               |
| participants      | uuid FK            |
| adversary         | uuid FK            |
| type              | enum EventTypeEnum |
| createdAt         | timestap           |
| updatedAt         | timestap           |

Um **Event** pode ter vários participantes **Member**

Um **Event** tem apenas um **Adversary**

### Entidade Score

| COLUNA         | TIPO     |
| -------------- | -------- |
| id             | uuid PK  |
| member         | uuid FK  |
| event          | uuid FK  |
| score_quantity | text     |
| createdAt      | timestap |
| updatedAt      | timestap |

Um **Match** pode ter vários participantes **Member**

Um **Event** tem apenas um **Adversary**

### FootEnum

DESTRO
CANHOTO

### EventTypeEnum

RESENHA
AMISTOSO

## Novos componentes

###

Neste projeto, quero que crie uma página dinâmica para cada evento com maiores detalhes para os eventos, mostrando a lista os membros que vao participar porém, caso seja resenha, pode aparecer os Members, mesmo que não sejam Players, porém, se for amistoso, somente os players podem ser convocados.

Para partidas que já aconteceram, pode por os resultados e os marcadores.

crie também uma página dinamica para cada jogador com suas informações e hitorico de jogos, gols.

crie também uma página de não autorizado e uma página de not found
