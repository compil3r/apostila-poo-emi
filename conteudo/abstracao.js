window.POO = window.POO || {};
window.POO.apostilas = window.POO.apostilas || {};
window.POO.apostilas['abstracao'] = {
  "meta": {
    "id": "abstracao",
    "title": "Abstração: modelar antes de programar",
    "eyebrow": "UNIDADE 00 · POO",
    "icon": "◇",
    "lead": "Antes de escrever qualquer classe, você precisa saber o que modelar — e o que ignorar. Abstração é a habilidade de enxergar as partes que importam para o problema e deixar o resto de lado.",
    "chips": ["POO", "MODELAGEM", "ENSINO MÉDIO INTEGRADO"],
    "objectives": [
      "Entender o que é abstração e por que ela é central em POO.",
      "Identificar entidades relevantes em uma descrição de problema.",
      "Definir atributos (o que a entidade sabe) e responsabilidades (o que ela faz).",
      "Esboçar um modelo antes de escrever qualquer código."
    ]
  },
  "blocks": [

    {
      "type": "module",
      "num": "1",
      "label": "CONCEITO",
      "title": "O que é abstração",
      "desc": "Focar no que importa, ignorar o que não importa — e entender que isso depende do problema."
    },

    {
      "type": "h2",
      "text": "1. Ver só o que importa"
    },
    {
      "type": "p",
      "text": "Pense em um carro. Quando você está no banco do passageiro, o carro é: banco, janela, ar-condicionado, talvez uma música no rádio. Quando você está aprendendo a dirigir, o carro é: volante, pedais, câmbio, espelhos. Quando o mecânico abre o capô, o carro é: motor, correia, velas, radiador."
    },
    {
      "type": "p",
      "text": "O carro é o mesmo. O que muda é o que <em>importa</em> para cada pessoa, em cada situação."
    },
    {
      "type": "p",
      "text": "Isso é <strong>abstração</strong>: selecionar os detalhes que são relevantes para um determinado propósito e ignorar o resto."
    },
    {
      "type": "callout",
      "text": "Abstração não é simplificação ingênua. É a escolha consciente de quais detalhes importam para o problema que você está resolvendo."
    },
    {
      "type": "p",
      "text": "Em programação orientada a objetos, você vai constantemente fazer esse exercício: dado um problema do mundo real, o que do mundo real precisa existir no programa?"
    },
    {
      "type": "p",
      "text": "Considere um sistema para uma biblioteca:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "Um livro tem título, autor, ano, editora, número de páginas, cor da capa, peso, cheiro de papel...  mas para um sistema de empréstimos, o que importa é: título, autor, ISBN, disponibilidade.",
        "Um usuário tem nome, endereço, idade, cor dos olhos, tamanho do sapato...  mas para o sistema: nome, CPF, livros emprestados."
      ]
    },
    {
      "type": "p",
      "text": "A mesma coisa, filtrada pelo que o problema precisa."
    },
    {
      "type": "h3",
      "text": "Exercício 1 — Filtrando o que importa"
    },
    {
      "type": "p",
      "text": "Para cada objeto abaixo, liste quais atributos importariam em cada contexto:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Um <strong>aluno</strong> — para um sistema de notas vs. para um sistema de controle de acesso ao refeitório.",
        "Um <strong>produto</strong> — para um e-commerce vs. para o controle de estoque de um depósito.",
        "Uma <strong>música</strong> — para um aplicativo de streaming vs. para um sistema de direitos autorais."
      ]
    },
    {
      "type": "quote",
      "text": "O mesmo objeto do mundo real pode ser abstraído de formas completamente diferentes. O que determina qual abstração usar?"
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "2. Abstração e programação orientada a objetos"
    },
    {
      "type": "p",
      "text": "Em POO, a abstração é o ponto de partida. Antes de escrever qualquer coisa, você precisa identificar quais partes do problema merecem existir no programa — e como descrevê-las."
    },
    {
      "type": "p",
      "text": "Para cada entidade que você identificar, vai precisar responder duas perguntas:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<strong>O que esta entidade sabe sobre si mesma?</strong> — quais dados ela carrega;",
        "<strong>O que esta entidade sabe fazer?</strong> — quais ações ela pode executar."
      ]
    },
    {
      "type": "p",
      "text": "Essas duas perguntas vão guiar tudo que você vai construir daqui pra frente. Esta apostila é um treino para respondê-las bem — antes de tocar no teclado."
    },
    {
      "type": "hr"
    },

    {
      "type": "module",
      "num": "2",
      "label": "MODELAGEM",
      "title": "Entidades, atributos e responsabilidades",
      "desc": "Como ler um problema e enxergar o que precisa virar classe, dados e comportamento."
    },

    {
      "type": "h2",
      "text": "3. Identificando entidades"
    },
    {
      "type": "p",
      "text": "Quando você lê a descrição de um problema, as <strong>entidades</strong> — as coisas que precisam existir no sistema — costumam aparecer como <strong>substantivos</strong>."
    },
    {
      "type": "p",
      "text": "Leia esta descrição:"
    },
    {
      "type": "p",
      "text": "<em>\"Uma escola quer gerenciar seus alunos e turmas. Cada aluno tem um nome e uma matrícula, e pode estar matriculado em uma turma. Cada turma tem um código e uma lista de alunos. Os professores podem lançar notas para os alunos de suas turmas.\"</em>"
    },
    {
      "type": "p",
      "text": "Sublinhando os substantivos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "escola",
        "aluno",
        "turma",
        "nome, matrícula (dados de aluno)",
        "código (dado de turma)",
        "professor",
        "nota"
      ]
    },
    {
      "type": "p",
      "text": "Nem todo substantivo vira uma classe — alguns são apenas atributos (como nome e matrícula). A pergunta que separa os dois é: <em>\"esse conceito precisa ter comportamentos ou estar ligado a outros dados?\"</em>"
    },
    {
      "type": "p",
      "text": "Candidatos a classe no exemplo:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>Aluno</code> — tem dados próprios e vai receber notas;",
        "<code>Turma</code> — agrupa alunos e tem um código;",
        "<code>Professor</code> — lança notas;",
        "<code>Nota</code> — pode ser só um número, ou pode precisar de data e disciplina — depende do que o sistema precisa."
      ]
    },
    {
      "type": "p",
      "text": "\"Escola\" pode ser apenas o contexto do sistema, não uma entidade que precisa de classe."
    },
    {
      "type": "callout",
      "text": "Uma entidade vira classe quando tem dados próprios, comportamentos ou precisa ser referenciada por outras entidades. Um dado simples vira atributo."
    },
    {
      "type": "h3",
      "text": "Exercício 2 — Encontrando entidades"
    },
    {
      "type": "p",
      "text": "Leia a descrição abaixo e liste os candidatos a classe:"
    },
    {
      "type": "p",
      "text": "<em>\"Um cinema quer um sistema para venda de ingressos. O cinema tem várias salas, e cada sala exibe um filme por vez em determinados horários. O cliente escolhe um filme, um horário e compra um ingresso para uma poltrona específica. O ingresso tem um preço que pode variar por tipo (inteira, meia).\"</em>"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Liste todos os substantivos da descrição.",
        "Separe os que provavelmente viram <strong>classe</strong> dos que provavelmente viram <strong>atributo</strong>.",
        "Justifique sua escolha para pelo menos dois casos onde a decisão não é óbvia."
      ]
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "4. Definindo atributos"
    },
    {
      "type": "p",
      "text": "Depois de identificar as entidades, o próximo passo é decidir quais dados cada uma precisa carregar — os seus <strong>atributos</strong>."
    },
    {
      "type": "p",
      "text": "Para isso, pergunte: <em>\"o que este objeto precisa saber sobre si mesmo para que o sistema funcione?\"</em>"
    },
    {
      "type": "p",
      "text": "Voltando ao sistema escolar:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>Aluno</code>: <code>nome</code>, <code>matricula</code>, <code>nota</code>",
        "<code>Turma</code>: <code>codigo</code>, <code>lista_de_alunos</code>",
        "<code>Professor</code>: <code>nome</code>, <code>disciplina</code>"
      ]
    },
    {
      "type": "p",
      "text": "Dois critérios para incluir um atributo:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "<strong>O sistema precisa desse dado?</strong> Se nunca vai ser usado, não coloque.",
        "<strong>Esse dado pertence a esta entidade?</strong> Nota é do aluno, não do professor (o professor lança, mas a nota é do aluno)."
      ]
    },
    {
      "type": "h3",
      "text": "Exercício 3 — Atributos das entidades"
    },
    {
      "type": "p",
      "text": "Retome as entidades que você identificou no Exercício 2 (cinema). Para cada uma, liste os atributos que o sistema precisaria."
    },
    {
      "type": "p",
      "text": "Dica: releia a descrição procurando dados que pertencem a cada entidade — não invente informações que não estão no problema."
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "5. Definindo responsabilidades"
    },
    {
      "type": "p",
      "text": "Além de dados, entidades têm <strong>responsabilidades</strong> — coisas que elas sabem fazer, ou que acontecem com elas."
    },
    {
      "type": "p",
      "text": "Para encontrá-las, pergunte: <em>\"quais ações o sistema precisa realizar, e quem é o ator natural de cada uma?\"</em>"
    },
    {
      "type": "p",
      "text": "Os verbos na descrição do problema costumam apontar para responsabilidades:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "\"o professor <strong>lança</strong> notas\" → responsabilidade de <code>Professor</code>: <code>lancar_nota(aluno, nota)</code>",
        "\"o aluno <strong>está matriculado</strong> em uma turma\" → responsabilidade de <code>Aluno</code> ou <code>Turma</code>: <code>matricular(aluno)</code>",
        "\"a turma <strong>tem</strong> uma lista de alunos\" → responsabilidade de <code>Turma</code>: <code>adicionar_aluno(aluno)</code>, <code>listar_alunos()</code>"
      ]
    },
    {
      "type": "p",
      "text": "A pergunta mais importante ao definir responsabilidades: <em>\"quem é o mais indicado para fazer isso?\"</em> Uma responsabilidade deve ficar na entidade que tem os dados necessários para executá-la."
    },
    {
      "type": "callout",
      "text": "Uma entidade só deve ser responsável pelo que diz respeito a ela. Se um método precisa de dados de outra entidade para funcionar, talvez ele esteja no lugar errado."
    },
    {
      "type": "h3",
      "text": "Exercício 4 — Responsabilidades das entidades"
    },
    {
      "type": "p",
      "text": "Ainda com o sistema de cinema, identifique as responsabilidades de cada entidade."
    },
    {
      "type": "p",
      "text": "Para cada responsabilidade, anote também qual entidade seria o ator natural — e por quê."
    },
    {
      "type": "quote",
      "text": "Quando uma ação envolve duas entidades (ex: um cliente comprando um ingresso), em qual das duas essa responsabilidade fica? O que guia essa decisão?"
    },
    {
      "type": "hr"
    },

    {
      "type": "module",
      "num": "3",
      "label": "PRÁTICA",
      "title": "Modelar antes de codificar",
      "desc": "Juntar entidades, atributos e responsabilidades num esboço — e aprender a validar o modelo antes de sair programando."
    },

    {
      "type": "h2",
      "text": "6. O esboço do modelo"
    },
    {
      "type": "p",
      "text": "Antes de abrir o editor de código, vale gastar alguns minutos escrevendo o modelo no papel (ou num bloco de notas). Não precisa ser formal — o objetivo é clareza, não burocracia."
    },
    {
      "type": "p",
      "text": "Um esboço simples para o sistema escolar:"
    },
    {
      "type": "code",
      "code": "Aluno\n  atributos: nome, matricula, nota\n  responsabilidades:\n    - esta_aprovado()  → True se nota >= 7\n    - atualizar_nota(nova_nota)\n\nTurma\n  atributos: codigo, alunos (lista)\n  responsabilidades:\n    - adicionar_aluno(aluno)\n    - media_da_turma()  → média das notas de todos os alunos\n\nProfessor\n  atributos: nome, disciplina\n  responsabilidades:\n    - lancar_nota(aluno, nota)"
    },
    {
      "type": "p",
      "text": "Esse esboço não é código — é uma descrição estruturada do que o sistema precisa ter. Ele força você a pensar sobre a organização antes de se preocupar com qualquer detalhe de sintaxe."
    },
    {
      "type": "p",
      "text": "Quando você chegar à hora de programar, o esboço vai ser o mapa. Cada entidade vai se tornar uma estrutura no código, cada dado vai ter seu lugar, cada responsabilidade vai ter seu nome. O esboço não é um passo opcional — é o que separa quem programa com direção de quem programa no escuro."
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "7. Perguntas que o modelo deve responder"
    },
    {
      "type": "p",
      "text": "Antes de considerar um esboço pronto, verifique se ele responde às perguntas do sistema:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "Quais entidades o sistema precisa representar?",
        "Cada entidade tem todos os dados de que precisa?",
        "Cada responsabilidade está na entidade certa?",
        "Alguma entidade está fazendo coisas que não são dela?",
        "Existe algo no problema que nenhuma entidade cobre?"
      ]
    },
    {
      "type": "p",
      "text": "Esse checklist não garante um modelo perfeito — mas evita que você descubra problemas básicos no meio do código."
    },
    {
      "type": "callout",
      "text": "Um bom modelo é aquele que você consegue explicar em voz alta para alguém que não conhece o código. Se você trava na explicação, o modelo ainda tem buracos."
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "8. Modelos mudam — e tudo bem"
    },
    {
      "type": "p",
      "text": "O esboço inicial quase nunca é o modelo final. Conforme você avança no problema, aparecem detalhes que não estavam visíveis na primeira leitura: uma entidade precisa de um dado a mais, uma responsabilidade ficou no lugar errado, duas entidades poderiam ser uma só."
    },
    {
      "type": "p",
      "text": "Isso é normal. O esboço não existe para ser perfeito — existe para que você não comece sem nenhuma direção."
    },
    {
      "type": "p",
      "text": "Quem modela antes ajusta <em>estrutura</em>. Quem sai programando sem pensar acaba ajustando <em>confusão</em>."
    },
    {
      "type": "h3",
      "text": "Exercício 5 — Modelando do zero"
    },
    {
      "type": "p",
      "text": "Leia a descrição abaixo e produza um esboço completo: entidades, atributos e responsabilidades."
    },
    {
      "type": "p",
      "text": "<em>\"Uma academia quer um sistema para gerenciar seus alunos e planos. Cada aluno tem nome e CPF, e está vinculado a um plano (mensal, trimestral ou anual). O sistema precisa saber se a matrícula do aluno está ativa ou vencida. Um personal trainer pode ter vários alunos sob sua orientação.\"</em>"
    },
    {
      "type": "p",
      "text": "Depois de fazer o esboço, responda:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Quantas classes você identificou? Quais são elas?",
        "Onde ficou a responsabilidade de verificar se a matrícula está ativa?",
        "O plano (mensal, trimestral, anual) é uma classe ou um atributo do aluno? Justifique.",
        "Que informações faltam na descrição para você completar o modelo?"
      ]
    },
    {
      "type": "h3",
      "text": "Exercício 6 — Revisando o modelo"
    },
    {
      "type": "p",
      "text": "Troque o esboço do Exercício 5 com um colega."
    },
    {
      "type": "p",
      "text": "Leia o modelo dele e tente responder, sem pedir explicações:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Você consegue entender o que cada entidade representa?",
        "Os dados fazem sentido para a entidade que os carrega?",
        "As responsabilidades estão nas entidades certas?",
        "Tem alguma coisa do problema que o modelo não cobre?"
      ]
    },
    {
      "type": "p",
      "text": "Depois, discutam as diferenças entre os dois modelos. Não existe uma resposta única certa — mas algumas escolhas são mais coerentes com o problema do que outras."
    },
    {
      "type": "quote",
      "text": "Seu colega fez alguma escolha diferente da sua? Qual das duas faz mais sentido — e por quê?"
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "9. O que você aprendeu nesta apostila"
    },
    {
      "type": "p",
      "text": "Abstração é a habilidade de selecionar os detalhes certos para o problema certo. Em POO, ela se manifesta como a escolha consciente de:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<strong>quais entidades</strong> do mundo real precisam existir no programa;",
        "<strong>quais atributos</strong> cada entidade precisa carregar;",
        "<strong>quais responsabilidades</strong> cada entidade vai assumir."
      ]
    },
    {
      "type": "p",
      "text": "Esses três elementos — entidade, atributo, responsabilidade — são a base do que você vai aprender a programar nas próximas unidades. A sintaxe vai ser nova, mas as perguntas serão as mesmas: o que este objeto sabe? O que ele faz?"
    },
    {
      "type": "p",
      "text": "Na Unidade 1, você vai aprender como expressar esse modelo em Python. O que construiu aqui — a capacidade de enxergar o problema antes de codificar — vai ser a diferença entre escrever código que faz sentido e código que apenas funciona."
    }

  ]
};
