# Site da disciplina — Programação Orientada a Objetos

Site estático (HTML/CSS/JS, sem build) com as apostilas da disciplina, seguindo o
design system **Aulas em Construção**. Tem catálogo organizado por **unidades**,
visualizador de apostila com menu lateral em três níveis (**módulo → seção →
subtópico**), scrollspy (você se localiza enquanto lê), barra de progresso, cópia
de trechos de código e layout responsivo.

## Hierarquia do conteúdo

```
Disciplina → Unidade → Apostila → Módulo → Seção → Subtópico
```

- **Unidade**: grande fase do curso (agrupa apostilas no catálogo da home).
- **Apostila**: o material navegável (abre em `apostila.html?a=<id>`).
- **Módulo / Seção / Subtópico**: a estrutura interna da apostila (faixa de
  abertura de módulo, seções e exercícios/subtópicos).

## Como rodar

É um site estático. Abra com um servidor local simples (o `file://` direto não
carrega os scripts em alguns navegadores):

```bash
cd site-poo
python3 -m http.server 8000
# abra http://localhost:8000
```

Para publicar, basta subir a pasta `site-poo/` inteira em qualquer hospedagem
estática (GitHub Pages, Netlify, etc.).

## Estrutura

```
site-poo/
  index.html              Catálogo da disciplina
  apostila.html           Visualizador (lê ?a=<id> da apostila)
  assets/
    tokens.css            Tokens do design system (cores, tipografia, espaços)
    app.css               Layout e componentes do site
    syntax.js             Destaque de sintaxe Python
    viewer.js             Render da apostila + navegação + cópia de código
    home.js               Render do catálogo
  conteudo/
    catalogo.js           Unidades e apostilas que aparecem na home
    encapsulamento.js     Conteúdo da apostila de encapsulamento
```

## Como adicionar uma nova apostila

1. **Crie o conteúdo** em `conteudo/<id>.js`, registrando-o no objeto global.
   O conteúdo é uma lista ordenada de blocos:

   ```js
   window.POO = window.POO || {};
   window.POO.apostilas = window.POO.apostilas || {};
   window.POO.apostilas['heranca'] = {
     meta: {
       title: 'Herança e reuso de classes',
       eyebrow: 'UNIDADE · POO',
       lead: 'Texto de abertura. Pode usar <code>code</code> e <strong>negrito</strong>.',
       chips: ['PYTHON', 'LEITURA + EXERCÍCIOS'],
       objectives: ['Objetivo 1...', 'Objetivo 2...'],
     },
     blocks: [
       { type: 'module', num: '1', label: 'CONCEITO', title: 'Título do módulo', desc: 'Frase de abertura.' },
       { type: 'h2', text: '1. Primeiro tópico' },
       { type: 'p', text: 'Parágrafo com <code>exemplo</code>.' },
       { type: 'list', list: 'ul', items: ['item a', 'item b'] },
       { type: 'list', list: 'ol', items: ['passo 1', 'passo 2'] },
       { type: 'code', code: 'class Animal:\n    pass' },
       { type: 'quote', text: 'Pergunta para refletir.' },
       { type: 'h3', text: 'Exercício 1 — Título' },  // vira um cartão de exercício
       { type: 'hr' },
     ],
   };
   ```

2. **Registre no catálogo** em `conteudo/catalogo.js`: encontre a unidade certa em
   `window.POO.unidades` e adicione (ou edite) um item em `apostilas` com o mesmo
   `id` e `status: 'disponivel'`.

3. **Carregue o script** em `apostila.html`, junto dos outros `conteudo/*.js`:

   ```html
   <script src="conteudo/heranca.js"></script>
   ```

Pronto: a apostila aparece na unidade certa e abre em `apostila.html?a=heranca`.

### Tipos de bloco aceitos

| `type`   | Campos                       | Vira                                                            |
| -------- | ---------------------------- | --------------------------------------------------------------- |
| `module` | `num?`, `label`, `title`, `desc?` | Faixa de abertura de módulo (mundo escuro) + grupo no sumário. Sem `num` = módulo de revisão. |
| `h2`     | `text`                       | Seção (entra no sumário). Use prefixo `"1. "` para numerar.      |
| `h3`     | `text`                       | Subtópico. `"Exercício N — ..."` vira cartão de exercício; `"Erro N: ..."` vira cartão de erro comum. |
| `p`      | `text`                       | Parágrafo (aceita `<code>`, `<strong>`, `<em>`).                |
| `list`   | `list: 'ul'\|'ol'`, `items[]` | Lista com marcadores ou numerada.                              |
| `code`   | `code`                       | Janela de código (Python). Com 3+ linhas mostra numeração.      |
| `quote`  | `text`                       | Cartão de reflexão ("Pare e pense").                            |
| `hr`     | —                            | Divisória.                                                      |

> Os blocos `module` são opcionais: uma apostila sem eles continua funcionando
> (as seções caem num módulo implícito, sem faixa de abertura).

> O conteúdo desta apostila foi importado da apostila original do Notion,
> preservando texto, código e exercícios.

## Trilha da disciplina

```
Programação Orientada a Objetos  (disciplina)
│
├── Unidade 0 · Da estrutura aos objetos              [PONTE]
│   ├── Apostila 0.1 — O Python que vamos usar (funções, dicts, referência/mutabilidade)
│   ├── Apostila 0.2 — Quando variáveis e funções soltas não escalam (motivação)
│   └── Apostila 0.3 — Abstração: modelar o problema antes de programar
│
├── Unidade 1 · Classes e objetos                     [FUNDAMENTOS]
│   └── Apostila 1.1 — Sua primeira classe
│       ├── Módulo 1 — Classe × objeto (o molde e a instância)
│       ├── Módulo 2 — Atributos, __init__ e self
│       ├── Módulo 3 — Métodos e comportamento
│       └── Módulo 4 — Estado e múltiplos objetos
│
├── Unidade 2 · Encapsulamento                        [PROTEÇÃO]
│   └── Apostila 2.1 — Encapsulamento em Python
│       ├── Módulo 1 — O problema (público demais dá errado)
│       ├── Módulo 2 — Mecanismos (_, validação, invariantes, __)
│       ├── Módulo 3 — Acesso controlado (getter/setter, @property, read-only)
│       ├── Módulo 4 — Robustez (métodos internos, raise ValueError, exemplo completo)
│       └── Módulo 5 — Projetos e fechamento (biblioteca, carrinho, atividade final)
│
├── Unidade 3 · Objetos que colaboram                 [COMPOSIÇÃO]
│   └── Apostila 3.1 — Associação e composição
│       ├── Módulo 1 — __str__: fazendo o objeto se descrever
│       ├── Módulo 2 — Objeto dentro de objeto
│       └── Módulo 3 — Listas de objetos
│
├── Unidade 4 · Herança                               [REUSO]
│   └── Apostila 4.1 — Herança e especialização (super(), sobrescrita, quando não herdar)
│
├── Unidade 5 · Polimorfismo e abstração              [GENERALIZAÇÃO]
│   ├── Apostila 5.1 — Polimorfismo e duck typing
│   └── Apostila 5.2 — Classes abstratas (ABC) e interfaces
│
└── Unidade 6 · Boas práticas e projeto final         [INTEGRAÇÃO]
    ├── Apostila 6.1 — Organização em arquivos, dunder methods, dataclasses
    └── Apostila 6.2 — Projeto integrador
```
