/* Catálogo da disciplina, organizado por UNIDADES.
   Cada unidade agrupa uma ou mais apostilas. Para liberar uma apostila:
   1. crie conteudo/<id>.js (registrando window.POO.apostilas['<id>'])
   2. carregue o script em apostila.html
   3. troque o status da apostila para 'disponivel' aqui.
   Unidades/apostilas com status 'em-breve' aparecem como placeholders. */
window.POO = window.POO || {};
window.POO.disciplina = {
  curso: "Ensino Médio Integrado · IFRS Porto Alegre",
  nome: "Programação Orientada a Objetos",
  sigla: "POO",
  subtitulo: "Código, dados e criação em movimento.",
  intro:
    "Materiais de estudo da disciplina, organizados em unidades — do Python " +
    "estruturado que você já conhece até projetos completos com objetos. Cada " +
    "apostila combina explicação, exemplos em código e exercícios para você " +
    "construir entendimento, não apenas copiar resultados.",
};

window.POO.unidades = [
  {
    num: "0",
    nome: "Da estrutura aos objetos",
    label: "PONTE",
    resumo:
      "A passagem do Python estruturado para o pensamento por objetos: relembrar o " +
      "necessário, sentir o problema e aprender a modelar.",
    apostilas: [
      { id: "python-revisao", title: "O Python que vamos usar", resumo: "Funções, listas, dicionários e a diferença entre referência e cópia.", chips: ["PYTHON"], status: "em-breve" },
      { id: "problema-estruturado", title: "Quando variáveis e funções soltas não escalam", resumo: "O problema que motiva organizar o código em objetos.", chips: ["PYTHON"], status: "em-breve" },
      { id: "abstracao", title: "Abstração: modelar antes de programar", resumo: "Enxergar entidades, atributos e responsabilidades no problema.", chips: ["POO"], modulos: 3, status: "disponivel" },
    ],
  },
  {
    num: "1",
    nome: "Classes e objetos",
    label: "FUNDAMENTOS",
    resumo: "Construir a primeira classe: molde e instância, atributos, métodos e estado.",
    apostilas: [
      { id: "classes-objetos", title: "Sua primeira classe", resumo: "Classe × objeto, __init__ e self, métodos, estado e múltiplos objetos.", chips: ["PYTHON", "POO"], modulos: 4, status: "disponivel" },
    ],
  },
  {
    num: "2",
    nome: "Encapsulamento",
    label: "PROTEÇÃO",
    resumo: "Proteger o estado do objeto: atributos internos, validação de regras, @property e interface pública.",
    apostilas: [
      {
        id: "encapsulamento",
        title: "Encapsulamento em Python",
        resumo: "Da convenção com _ ao @property: esconder dados, validar regras e expor uma interface pública segura.",
        chips: ["PYTHON", "POO"],
        modulos: 5,
        status: "disponivel",
      },
    ],
  },
  {
    num: "3",
    nome: "Objetos que colaboram",
    label: "COMPOSIÇÃO",
    resumo: "Objetos que contêm outros objetos e listas de objetos trabalhando juntos.",
    apostilas: [
      { id: "composicao", title: "Associação e composição", resumo: "Modelar relações entre objetos antes de pensar em herança.", chips: ["POO"], status: "em-breve" },
    ],
  },
  {
    num: "4",
    nome: "Herança",
    label: "REUSO",
    resumo: "Reaproveitar e especializar comportamento — e saber quando NÃO herdar.",
    apostilas: [
      { id: "heranca", title: "Herança e especialização", resumo: "super(), sobrescrita de métodos e hierarquias de classes.", chips: ["POO"], status: "em-breve" },
    ],
  },
  {
    num: "5",
    nome: "Polimorfismo e abstração",
    label: "GENERALIZAÇÃO",
    resumo: "Um mesmo nome, comportamentos diferentes; classes abstratas e interfaces.",
    apostilas: [
      { id: "polimorfismo", title: "Polimorfismo e duck typing", resumo: "Tratar objetos diferentes pela mesma interface.", chips: ["POO"], status: "em-breve" },
      { id: "abstratas", title: "Classes abstratas (ABC) e interfaces", resumo: "Definir contratos que as subclasses precisam cumprir.", chips: ["POO"], status: "em-breve" },
    ],
  },
  {
    num: "6",
    nome: "Boas práticas e projeto final",
    label: "INTEGRAÇÃO",
    resumo: "Organização em arquivos, métodos especiais, dataclasses e um projeto integrador.",
    apostilas: [
      { id: "boas-praticas", title: "Organização, dunder e dataclasses", resumo: "Deixar o código de objetos limpo e idiomático.", chips: ["PYTHON", "POO"], status: "em-breve" },
      { id: "projeto-final", title: "Projeto integrador", resumo: "Reunir tudo em um sistema completo orientado a objetos.", chips: ["PROJETO"], status: "em-breve" },
    ],
  },
];
