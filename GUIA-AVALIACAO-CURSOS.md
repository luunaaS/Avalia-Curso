# AvaliaCurso — Sistema de Avaliação de Cursos

Guia do projeto.

Trabalho N2 de Programação Web II. Alunos: Wanessa Luna e Diogo Silva.

## Como rodar

1. **Back-end** (na pasta raiz do projeto): `./mvnw spring-boot:run` (Windows: `mvnw.cmd spring-boot:run`). Sobe em http://localhost:8080.
2. **Front-end** (em `src/main/frontend`): `npm install` e depois `npm run dev`. Abre em http://localhost:5173.
3. Entrar com **admin / admin123** (pode tudo) ou **joao / joao123** (usuário comum, só avalia).

Na primeira execução o sistema cria 3 cursos de exemplo. As imagens de capa ficam na pasta `uploads/capas` (fora do banco, ignorada pelo git).

### Relacionamentos

- **Curso 1 — N Avaliacao** (`@OneToMany(mappedBy = "curso")` em Curso e `@ManyToOne` em Avaliacao). Excluir um curso exclui as avaliações dele (`cascade = REMOVE`).
- **Usuario 1 — N Avaliacao** (`@ManyToOne` em Avaliacao): toda avaliação tem um autor, que é o usuário logado (vem do token JWT).
- Restrição única no banco em `(curso_id, usuario_id)`.

### Endpoints

| Método | URL | Quem pode |
|---|---|---|
| GET | `/api/cursos`, `/api/cursos/{id}` | qualquer usuário logado |
| POST, PUT, DELETE | `/api/cursos`, `/api/cursos/{id}` | ADMIN |
| POST, DELETE | `/api/cursos/{id}/capa` (multipart, campo `arquivo`) | ADMIN |
| GET | `/api/cursos/{id}/capa` | público |
| GET | `/api/avaliacoes`, `/api/avaliacoes?cursoId=1`, `/api/avaliacoes/{id}` | qualquer usuário logado |
| POST | `/api/avaliacoes` | qualquer usuário logado |
| PUT | `/api/avaliacoes/{id}` | só o autor |
| DELETE | `/api/avaliacoes/{id}` | o autor ou ADMIN |

### Regras de negócio (nos Services)

**CursoService**
- Não pode haver dois cursos com o mesmo nome (sem diferenciar maiúsculas).
- Calcula a **média das notas** (1 casa decimal) e o **total de avaliações** de cada curso.
- Capa: aceita só JPG, PNG, WEBP ou GIF, até 2 MB; salva com nome aleatório (UUID) e apaga a imagem antiga ao trocar ou excluir o curso.

**AvaliacaoService**
- Cada usuário avalia um curso **uma única vez**.
- Só o autor edita a própria avaliação; o autor ou o ADMIN pode excluir.
- A data da avaliação é definida pelo sistema.

### Validação (Bean Validation, extra)

- Curso: nome obrigatório (3 a 100 caracteres), professor obrigatório, carga horária de 1 a 1000 horas, descrição até 1000 caracteres.
- Avaliação: curso obrigatório, nota de 1 a 5, comentário até 500 caracteres.
- `@Valid` nos controllers; as mensagens aparecem embaixo de cada campo no formulário.