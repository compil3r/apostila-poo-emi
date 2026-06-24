window.POO = window.POO || {};
window.POO.apostilas = window.POO.apostilas || {};
window.POO.apostilas['classes-objetos'] = {
  "meta": {
    "id": "classes-objetos",
    "title": "Sua primeira classe",
    "eyebrow": "UNIDADE 01 · POO",
    "icon": "[ ]",
    "lead": "Tudo em POO começa com um molde e o que você constrói a partir dele. Aqui você vai criar sua primeira classe em Python, aprender o que são atributos e métodos, e entender por que cada objeto carrega o seu próprio estado.",
    "chips": ["PYTHON", "LEITURA + EXERCÍCIOS", "ENSINO MÉDIO INTEGRADO"],
    "objectives": [
      "Distinguir classe de objeto e criar instâncias em Python.",
      "Definir atributos com <code>__init__</code> e entender o papel do <code>self</code>.",
      "Criar métodos que leem e que modificam o estado de um objeto.",
      "Reconhecer que cada objeto tem seu próprio estado, independente dos demais."
    ]
  },
  "blocks": [

    {
      "type": "module",
      "num": "1",
      "label": "FUNDAMENTO",
      "title": "Classe × objeto: o molde e o que nasce dele",
      "desc": "O que é uma classe, o que é um objeto, e como criar vários a partir do mesmo molde."
    },

    {
      "type": "h2",
      "text": "1. O que é uma classe?"
    },
    {
      "type": "p",
      "text": "Antes de escrever qualquer código, vamos entender a ideia central de POO."
    },
    {
      "type": "p",
      "text": "Imagine um <strong>cortador de biscoitos</strong>."
    },
    {
      "type": "p",
      "text": "O cortador não é um biscoito. Ele define a <em>forma</em> que todos os biscoitos vão ter. Com um único cortador você pode fazer dez, cem, mil biscoitos — cada um com a sua própria massa e recheio, mas todos com a mesma forma de base."
    },
    {
      "type": "p",
      "text": "Em programação orientada a objetos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "a <strong>classe</strong> é o cortador — o molde que define como algo deve ser;",
        "o <strong>objeto</strong> é o biscoito — algo concreto criado a partir desse molde."
      ]
    },
    {
      "type": "p",
      "text": "Outro paralelo: pense na planta baixa de uma casa. A planta não é uma casa. Mas a partir dela você pode construir várias casas — cada uma com a sua cor, mobília e moradores, mas todas seguindo o mesmo projeto."
    },
    {
      "type": "callout",
      "text": "Classe = molde. Objeto = algo concreto criado a partir desse molde. De uma classe, você pode criar quantos objetos quiser."
    },
    {
      "type": "p",
      "text": "Exemplos do mundo real:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<strong>Classe</strong> <code>Aluno</code> → <strong>objetos</strong>: Ana, Bruno, Carla — cada um com seu nome e nota;",
        "<strong>Classe</strong> <code>Produto</code> → <strong>objetos</strong>: Caderno, Caneta, Mochila — cada um com seu preço;",
        "<strong>Classe</strong> <code>Personagem</code> → <strong>objetos</strong>: Guerreiro, Arqueiro, Mago — cada um com sua vida e força."
      ]
    },
    {
      "type": "h3",
      "text": "Exercício 1 — Identificando classes e objetos"
    },
    {
      "type": "p",
      "text": "Para cada situação abaixo, identifique qual seria a classe e quais seriam exemplos de objetos:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Um sistema de biblioteca que gerencia livros.",
        "Um jogo com personagens que têm nome, vida e força.",
        "Um aplicativo de música com músicas que têm título, artista e duração.",
        "Um sistema escolar com turmas e professores."
      ]
    },
    {
      "type": "quote",
      "text": "O que todos os objetos de uma mesma classe têm em comum? O que pode ser diferente entre eles?"
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "2. Sua primeira classe em Python"
    },
    {
      "type": "p",
      "text": "Em Python, criamos uma classe com a palavra-chave <code>class</code>, seguida do nome e dois pontos. O conteúdo fica indentado abaixo:"
    },
    {
      "type": "code",
      "code": "class Aluno:\n    pass"
    },
    {
      "type": "p",
      "text": "Por enquanto a classe está vazia — <code>pass</code> é um marcador que diz ao Python: \"este bloco existe, mas ainda não tem conteúdo\"."
    },
    {
      "type": "p",
      "text": "Dois detalhes importantes sobre o nome da classe:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "Use <strong>CamelCase</strong>: primeira letra de cada palavra em maiúscula, sem espaços ou underlines. Escreva <code>ContaBancaria</code>, não <code>conta_bancaria</code>;",
        "Use o singular: <code>Aluno</code>, não <code>Alunos</code>. A classe descreve um tipo de coisa, não uma coleção."
      ]
    },
    {
      "type": "h3",
      "text": "Exercício 2 — Corrigindo nomes de classe"
    },
    {
      "type": "p",
      "text": "Corrija os nomes abaixo para seguir a convenção CamelCase:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "<code>conta_bancaria</code>",
        "<code>personagem_de_jogo</code>",
        "<code>produto</code>",
        "<code>livro_da_biblioteca</code>",
        "<code>usuario_do_sistema</code>"
      ]
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "3. Criando objetos a partir de uma classe"
    },
    {
      "type": "p",
      "text": "Com a classe definida, criamos objetos chamando o nome da classe como se fosse uma função:"
    },
    {
      "type": "code",
      "code": "class Aluno:\n    pass\n\naluno1 = Aluno()\naluno2 = Aluno()\naluno3 = Aluno()"
    },
    {
      "type": "p",
      "text": "<code>aluno1</code>, <code>aluno2</code> e <code>aluno3</code> são três objetos criados a partir da mesma classe <code>Aluno</code>. Criar um objeto a partir de uma classe chama-se <strong>instanciar</strong> — cada objeto é uma <strong>instância</strong> da classe."
    },
    {
      "type": "p",
      "text": "Podemos confirmar isso com <code>type()</code>:"
    },
    {
      "type": "code",
      "code": "print(type(aluno1))  # <class '__main__.Aluno'>\nprint(type(aluno2))  # <class '__main__.Aluno'>"
    },
    {
      "type": "p",
      "text": "Os dois são do tipo <code>Aluno</code>. Mas, por enquanto, a classe está vazia — nenhum dos objetos tem dados nem comportamentos. Vamos resolver isso a seguir."
    },
    {
      "type": "h3",
      "text": "Exercício 3 — Instanciando objetos"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>Produto</code> (com <code>pass</code> por enquanto). Depois instancie três objetos a partir dela e verifique o tipo de cada um com <code>type()</code>."
    },
    {
      "type": "quote",
      "text": "Os três objetos têm o mesmo tipo. Em que sentido eles são iguais? Em que sentido podem ser diferentes?"
    },
    {
      "type": "hr"
    },

    {
      "type": "module",
      "num": "2",
      "label": "FUNDAMENTO",
      "title": "Atributos, __init__ e self",
      "desc": "Como guardar dados dentro de um objeto, o papel do construtor e o que o self representa."
    },

    {
      "type": "h2",
      "text": "4. Atributos: o que o objeto sabe sobre si mesmo"
    },
    {
      "type": "p",
      "text": "Um objeto vazio não carrega nenhuma informação. O que torna os objetos úteis é a capacidade de guardar <strong>dados</strong> — chamados de <strong>atributos</strong>."
    },
    {
      "type": "p",
      "text": "Um atributo é uma variável que pertence a um objeto específico."
    },
    {
      "type": "p",
      "text": "Pense em um aluno. O que um aluno sabe sobre si mesmo?"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "o seu nome;",
        "a sua matrícula;",
        "a sua nota;",
        "a sua frequência."
      ]
    },
    {
      "type": "p",
      "text": "Esses são os atributos de um objeto <code>Aluno</code>. Cada aluno tem os seus próprios — o nome de Ana é diferente do nome de Bruno, a nota de um não afeta a do outro."
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "5. O método __init__: preparando o objeto ao nascer"
    },
    {
      "type": "p",
      "text": "Para que um objeto já nasça com dados, usamos um método especial chamado <code>__init__</code>."
    },
    {
      "type": "p",
      "text": "O <code>__init__</code> é chamado automaticamente toda vez que você cria um objeto. Pense nele como o momento em que o objeto \"acorda\" e recebe suas informações iniciais."
    },
    {
      "type": "code",
      "code": "class Aluno:\n    def __init__(self, nome, nota):\n        self.nome = nome\n        self.nota = nota"
    },
    {
      "type": "p",
      "text": "Agora, para criar um aluno, você precisa passar os dados:"
    },
    {
      "type": "code",
      "code": "aluno1 = Aluno(\"Ana\", 8.5)\naluno2 = Aluno(\"Bruno\", 6.0)\n\nprint(aluno1.nome)  # Ana\nprint(aluno2.nome)  # Bruno\nprint(aluno1.nota)  # 8.5"
    },
    {
      "type": "p",
      "text": "Para acessar um atributo de fora do objeto, usamos a <strong>notação de ponto</strong>: <code>objeto.atributo</code>."
    },
    {
      "type": "callout",
      "text": "<code>__init__</code> é chamado automaticamente ao criar o objeto. Você nunca escreve <code>aluno.__init__()</code> — o Python faz isso sozinho quando você escreve <code>Aluno(\"Ana\", 8.5)</code>."
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "6. O self: o objeto falando de si mesmo"
    },
    {
      "type": "p",
      "text": "<code>self</code> é o parâmetro mais importante de qualquer método. Ele representa o próprio objeto que está sendo criado ou usado."
    },
    {
      "type": "p",
      "text": "Quando escrevemos:"
    },
    {
      "type": "code",
      "code": "self.nome = nome"
    },
    {
      "type": "p",
      "text": "estamos dizendo: <em>\"guarde o valor de <code>nome</code> dentro deste objeto, num atributo também chamado <code>nome</code>\"</em>."
    },
    {
      "type": "p",
      "text": "Por que Python precisa do <code>self</code> explícito? Porque quando você tem vários objetos ao mesmo tempo, o Python precisa saber <em>qual</em> objeto está sendo manipulado."
    },
    {
      "type": "code",
      "code": "aluno1 = Aluno(\"Ana\", 8.5)\naluno2 = Aluno(\"Bruno\", 6.0)\n\nprint(aluno1.nome)  # Ana\nprint(aluno2.nome)  # Bruno"
    },
    {
      "type": "p",
      "text": "Quando você acessa <code>aluno1.nome</code>, o Python sabe que deve buscar o <code>nome</code> que está <em>dentro</em> de <code>aluno1</code>, não do <code>aluno2</code>. O <code>self</code> é quem faz essa ligação internamente."
    },
    {
      "type": "callout",
      "text": "<code>self</code> é sempre o primeiro parâmetro de qualquer método — mas você nunca o passa explicitamente ao chamar. O Python insere automaticamente o objeto que está à esquerda do ponto."
    },
    {
      "type": "h3",
      "text": "Exercício 4 — Classe com atributos"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>Produto</code> com os atributos <code>nome</code>, <code>preco</code> e <code>quantidade</code>."
    },
    {
      "type": "p",
      "text": "Depois, crie dois objetos <code>Produto</code> diferentes e imprima os atributos de cada um."
    },
    {
      "type": "p",
      "text": "Exemplo de uso esperado:"
    },
    {
      "type": "code",
      "code": "p1 = Produto(\"Caderno\", 12.90, 5)\np2 = Produto(\"Caneta\", 2.50, 20)\n\nprint(p1.nome)   # Caderno\nprint(p2.preco)  # 2.5"
    },
    {
      "type": "h3",
      "text": "Exercício 5 — Lendo o código"
    },
    {
      "type": "p",
      "text": "Leia o código abaixo e responda as perguntas:"
    },
    {
      "type": "code",
      "code": "class Cachorro:\n    def __init__(self, nome, raca, peso):\n        self.nome = nome\n        self.raca = raca\n        self.peso = peso\n\ndog1 = Cachorro(\"Rex\", \"Pastor Alemão\", 32)\ndog2 = Cachorro(\"Bolinha\", \"Poodle\", 5)"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Quais são os atributos da classe <code>Cachorro</code>?",
        "Qual é o valor de <code>dog1.peso</code>?",
        "Qual é o valor de <code>dog2.nome</code>?",
        "O que aparece ao executar <code>print(dog1.raca)</code>?",
        "Se você escrever <code>dog1.peso = 35</code>, isso muda o peso de <code>dog2</code> também? Por quê?"
      ]
    },
    {
      "type": "hr"
    },

    {
      "type": "module",
      "num": "3",
      "label": "COMPORTAMENTO",
      "title": "Métodos: o que o objeto sabe fazer",
      "desc": "Funções dentro da classe — como leem atributos, como os modificam e como recebem parâmetros."
    },

    {
      "type": "h2",
      "text": "7. Métodos: funções que pertencem ao objeto"
    },
    {
      "type": "p",
      "text": "Até agora nossos objetos só guardam dados. Mas objetos também têm <strong>comportamentos</strong> — coisas que sabem fazer."
    },
    {
      "type": "p",
      "text": "Esses comportamentos são chamados de <strong>métodos</strong>: funções definidas dentro da classe."
    },
    {
      "type": "code",
      "code": "class Aluno:\n    def __init__(self, nome, nota):\n        self.nome = nome\n        self.nota = nota\n\n    def exibir_dados(self):\n        print(f\"Aluno: {self.nome}\")\n        print(f\"Nota: {self.nota}\")"
    },
    {
      "type": "p",
      "text": "Para chamar um método, usamos a notação de ponto — igual ao acesso a atributos:"
    },
    {
      "type": "code",
      "code": "aluno1 = Aluno(\"Ana\", 8.5)\naluno1.exibir_dados()\n\n# Saída:\n# Aluno: Ana\n# Nota: 8.5"
    },
    {
      "type": "p",
      "text": "Repare que o método usa <code>self.nome</code> e <code>self.nota</code> — ele acessa os atributos do próprio objeto que foi chamado."
    },
    {
      "type": "p",
      "text": "Quando você escreve <code>aluno1.exibir_dados()</code>, o Python passa <code>aluno1</code> como <code>self</code> automaticamente. Por isso você não passa nada entre os parênteses — mesmo o método tendo <code>self</code> declarado."
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "8. Métodos que leem e métodos que mudam"
    },
    {
      "type": "p",
      "text": "Métodos podem fazer dois tipos de coisa:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<strong>Ler</strong> atributos e retornar ou exibir informações — o objeto não muda;",
        "<strong>Modificar</strong> atributos — o objeto fica em um estado diferente depois."
      ]
    },
    {
      "type": "code",
      "code": "class Aluno:\n    def __init__(self, nome, nota):\n        self.nome = nome\n        self.nota = nota\n\n    def esta_aprovado(self):\n        return self.nota >= 7.0\n\n    def atualizar_nota(self, nova_nota):\n        self.nota = nova_nota"
    },
    {
      "type": "p",
      "text": "Uso:"
    },
    {
      "type": "code",
      "code": "aluno = Aluno(\"Carla\", 5.0)\n\nprint(aluno.esta_aprovado())  # False\n\naluno.atualizar_nota(8.0)\nprint(aluno.esta_aprovado())  # True"
    },
    {
      "type": "p",
      "text": "<code>esta_aprovado</code> lê a nota e retorna um resultado — não muda nada no objeto."
    },
    {
      "type": "p",
      "text": "<code>atualizar_nota</code> muda o atributo <code>nota</code>. Depois que ele é chamado, o objeto está diferente."
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "9. Métodos com parâmetros"
    },
    {
      "type": "p",
      "text": "Além do <code>self</code>, um método pode receber outros parâmetros — informações extras que ele precisa para fazer o trabalho."
    },
    {
      "type": "code",
      "code": "class Aluno:\n    def __init__(self, nome, nota):\n        self.nome = nome\n        self.nota = nota\n\n    def receber_bonus(self, pontos):\n        self.nota = self.nota + pontos\n        if self.nota > 10:\n            self.nota = 10\n\n    def exibir_dados(self):\n        print(f\"{self.nome}: {self.nota}\")"
    },
    {
      "type": "p",
      "text": "Uso:"
    },
    {
      "type": "code",
      "code": "aluno = Aluno(\"Diego\", 6.5)\naluno.exibir_dados()       # Diego: 6.5\n\naluno.receber_bonus(1.0)\naluno.exibir_dados()       # Diego: 7.5\n\naluno.receber_bonus(5.0)\naluno.exibir_dados()       # Diego: 10  (limitado ao teto)"
    },
    {
      "type": "p",
      "text": "O parâmetro <code>pontos</code> é passado na chamada. O <code>self</code> continua sendo preenchido automaticamente pelo Python."
    },
    {
      "type": "h3",
      "text": "Exercício 6 — Adicionando métodos a Produto"
    },
    {
      "type": "p",
      "text": "Retome a classe <code>Produto</code> do Exercício 4 e adicione os métodos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>exibir_dados()</code> — imprime nome, preço e quantidade;",
        "<code>valor_em_estoque()</code> — retorna <code>preco × quantidade</code>;",
        "<code>repor_estoque(qtd)</code> — soma <code>qtd</code> à quantidade atual."
      ]
    },
    {
      "type": "p",
      "text": "Teste com:"
    },
    {
      "type": "code",
      "code": "p = Produto(\"Caderno\", 12.90, 5)\np.exibir_dados()\nprint(p.valor_em_estoque())  # 64.5\n\np.repor_estoque(10)\np.exibir_dados()             # quantidade: 15"
    },
    {
      "type": "h3",
      "text": "Exercício 7 — Personagem de jogo"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>Personagem</code> com:"
    },
    {
      "type": "p",
      "text": "Atributos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>nome</code>;",
        "<code>vida</code>;",
        "<code>forca</code>."
      ]
    },
    {
      "type": "p",
      "text": "Métodos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>esta_vivo()</code> — retorna <code>True</code> se <code>vida > 0</code>;",
        "<code>sofrer_dano(dano)</code> — reduz a vida pelo valor de dano; vida não pode ficar abaixo de 0;",
        "<code>exibir_status()</code> — imprime nome, vida e força."
      ]
    },
    {
      "type": "p",
      "text": "Exemplo de uso:"
    },
    {
      "type": "code",
      "code": "heroi = Personagem(\"Arthas\", 100, 25)\n\nheroi.exibir_status()\nheroi.sofrer_dano(30)\nheroi.exibir_status()\n\nprint(heroi.esta_vivo())   # True\n\nheroi.sofrer_dano(80)\nheroi.exibir_status()      # vida: 0\nprint(heroi.esta_vivo())   # False"
    },
    {
      "type": "quote",
      "text": "O que acontece se você chamar sofrer_dano com um valor maior que a vida atual? Como você garante que a vida nunca fica negativa?"
    },
    {
      "type": "hr"
    },

    {
      "type": "module",
      "num": "4",
      "label": "ESTADO",
      "title": "Estado e múltiplos objetos",
      "desc": "O que é estado, como ele muda ao longo do tempo, e por que cada objeto vive o seu próprio."
    },

    {
      "type": "h2",
      "text": "10. O estado de um objeto"
    },
    {
      "type": "p",
      "text": "O <strong>estado</strong> de um objeto é o conjunto de valores dos seus atributos em um determinado momento."
    },
    {
      "type": "p",
      "text": "Pense em um personagem de jogo. No começo da partida, ele tem 100 de vida e 25 de força — esse é o estado inicial. Conforme a partida avança, ele sofre dano, ganha itens, perde energia. Cada mudança é uma mudança de estado."
    },
    {
      "type": "code",
      "code": "heroi = Personagem(\"Arthas\", 100, 25)\n\n# estado inicial\nheroi.exibir_status()  # vida: 100, forca: 25\n\nheroi.sofrer_dano(40)\n\n# estado após o dano\nheroi.exibir_status()  # vida: 60, forca: 25"
    },
    {
      "type": "p",
      "text": "O objeto é o mesmo. O que mudou foi o seu estado."
    },
    {
      "type": "callout",
      "text": "Estado não é uma foto fixa do objeto — é o que o objeto é <em>agora</em>. Métodos que modificam atributos estão, na prática, mudando o estado do objeto."
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "11. Vários objetos, estados independentes"
    },
    {
      "type": "p",
      "text": "Cada objeto criado a partir de uma classe tem o seu próprio estado. Mudar um objeto não afeta os outros."
    },
    {
      "type": "code",
      "code": "heroi = Personagem(\"Arthas\", 100, 25)\nvilao = Personagem(\"Kel'Thuzad\", 150, 40)\n\nheroi.sofrer_dano(60)\n\nprint(heroi.vida)   # 40 — o herói foi atingido\nprint(vilao.vida)   # 150 — o vilão continua intacto"
    },
    {
      "type": "p",
      "text": "<code>heroi</code> e <code>vilao</code> são objetos separados. Cada um tem a sua própria cópia dos atributos <code>nome</code>, <code>vida</code> e <code>forca</code>."
    },
    {
      "type": "p",
      "text": "Esse é um dos fundamentos de POO: os dados de um objeto pertencem a ele, não à classe."
    },
    {
      "type": "h3",
      "text": "Exercício 8 — Estados independentes"
    },
    {
      "type": "p",
      "text": "Crie dois objetos <code>Aluno</code> com nomes e notas diferentes."
    },
    {
      "type": "p",
      "text": "Depois, altere a nota de apenas um deles usando <code>atualizar_nota</code>."
    },
    {
      "type": "p",
      "text": "Imprima as notas dos dois antes e depois da alteração."
    },
    {
      "type": "quote",
      "text": "Alterar a nota de um aluno muda a nota do outro? Por quê?"
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "12. Juntando tudo: classe, atributos e métodos"
    },
    {
      "type": "p",
      "text": "Veja uma classe mais completa, reunindo os conceitos desta apostila:"
    },
    {
      "type": "code",
      "code": "class Aluno:\n    def __init__(self, nome, nota):\n        self.nome = nome\n        self.nota = nota\n\n    def esta_aprovado(self):\n        return self.nota >= 7.0\n\n    def atualizar_nota(self, nova_nota):\n        self.nota = nova_nota\n\n    def exibir_dados(self):\n        situacao = \"Aprovado\" if self.esta_aprovado() else \"Em recuperação\"\n        print(f\"{self.nome} — Nota: {self.nota} — {situacao}\")"
    },
    {
      "type": "p",
      "text": "Uso com uma lista de alunos:"
    },
    {
      "type": "code",
      "code": "a1 = Aluno(\"Ana\", 8.0)\na2 = Aluno(\"Bruno\", 5.5)\na3 = Aluno(\"Carla\", 7.0)\n\nfor aluno in [a1, a2, a3]:\n    aluno.exibir_dados()"
    },
    {
      "type": "p",
      "text": "Saída:"
    },
    {
      "type": "code",
      "code": "Ana — Nota: 8.0 — Aprovado\nBruno — Nota: 5.5 — Em recuperação\nCarla — Nota: 7.0 — Aprovado"
    },
    {
      "type": "p",
      "text": "Repare que <code>exibir_dados</code> chama <code>self.esta_aprovado()</code> — um método pode chamar outro método do mesmo objeto."
    },
    {
      "type": "h3",
      "text": "Exercício 9 — Sistema de alunos"
    },
    {
      "type": "p",
      "text": "Crie uma lista com pelo menos quatro objetos <code>Aluno</code> com notas variadas."
    },
    {
      "type": "p",
      "text": "Usando um <code>for</code>, faça o programa:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Exibir os dados de cada aluno.",
        "Contar quantos estão aprovados.",
        "Calcular a média geral da turma.",
        "Encontrar o aluno com a maior nota."
      ]
    },
    {
      "type": "quote",
      "text": "A lógica de contar aprovados deve ficar dentro da classe Aluno ou fora dela? Por quê?"
    },
    {
      "type": "hr"
    },

    {
      "type": "h2",
      "text": "13. O que você construiu até aqui"
    },
    {
      "type": "p",
      "text": "Nesta apostila você aprendeu os quatro conceitos iniciais de POO em Python:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<strong>Classe</strong> — o molde que define como um tipo de objeto deve ser;",
        "<strong>Objeto</strong> — uma instância concreta criada a partir da classe;",
        "<strong>Atributos</strong> — os dados que cada objeto carrega consigo;",
        "<strong>Métodos</strong> — os comportamentos que o objeto sabe executar."
      ]
    },
    {
      "type": "p",
      "text": "Você também viu que cada objeto tem seu próprio estado — e que métodos são o jeito certo de ler e modificar esse estado."
    },
    {
      "type": "p",
      "text": "Na próxima unidade, vamos ver o que acontece quando os dados de um objeto podem ser acessados e modificados por qualquer parte do programa — e por que isso é um problema."
    }

  ]
};
