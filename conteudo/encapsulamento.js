/* Conteúdo gerado a partir da apostila do Notion. Editável à mão. */
window.POO = window.POO || {};
window.POO.apostilas = window.POO.apostilas || {};
window.POO.apostilas['encapsulamento'] = {
  "meta": {
    "id": "encapsulamento",
    "title": "Encapsulamento em Python",
    "eyebrow": "UNIDADE 02 · POO",
    "icon": "{ }",
    "lead": "Um objeto bem construído protege o próprio estado. Aqui você vai aprender a esconder dados internos, controlar como eles mudam e expor uma interface pública segura — de <code>_atributo</code> a <code>@property</code>.",
    "chips": [
      "PYTHON",
      "LEITURA + EXERCÍCIOS",
      "ENSINO MÉDIO INTEGRADO"
    ],
    "objectives": [
      "Identificar estado e comportamento dentro de uma classe.",
      "Proteger atributos internos e validar regras de negócio na própria classe.",
      "Usar <code>@property</code> para acesso controlado e propriedades somente leitura.",
      "Separar interface pública de implementação interna."
    ]
  },
  "blocks": [
    {
      "type": "module",
      "label": "REVISÃO",
      "title": "Retomada: como um objeto é feito",
      "desc": "Antes de proteger o estado de um objeto, vamos relembrar classe, objeto, atributos e métodos."
    },
    {
      "type": "h2",
      "text": "1. Retomada: o que é Programação Orientada a Objetos?"
    },
    {
      "type": "p",
      "text": "Programação Orientada a Objetos, ou POO, é uma forma de organizar programas usando <strong>objetos</strong>."
    },
    {
      "type": "p",
      "text": "Um objeto representa alguma coisa do mundo real ou do próprio sistema. Por exemplo:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "um aluno;",
        "uma conta bancária;",
        "um produto;",
        "um livro;",
        "um personagem de jogo;",
        "um usuário de sistema;",
        "um pedido de compra."
      ]
    },
    {
      "type": "p",
      "text": "Cada objeto normalmente possui duas partes importantes:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<strong>dados</strong>, também chamados de atributos;",
        "<strong>ações</strong>, também chamadas de métodos."
      ]
    },
    {
      "type": "p",
      "text": "Por exemplo, pense em um objeto <code>Aluno</code>."
    },
    {
      "type": "p",
      "text": "Ele pode ter atributos como:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "nome;",
        "matrícula;",
        "nota;",
        "frequência."
      ]
    },
    {
      "type": "p",
      "text": "E pode ter métodos como:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "calcular média;",
        "verificar aprovação;",
        "alterar nota;",
        "exibir dados."
      ]
    },
    {
      "type": "p",
      "text": "Em POO, tentamos organizar o programa aproximando os dados das ações relacionadas a esses dados."
    },
    {
      "type": "p",
      "text": "Em vez de deixar várias variáveis soltas pelo código, criamos objetos que guardam informações e oferecem comportamentos."
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "2. Classe e objeto"
    },
    {
      "type": "p",
      "text": "Uma <strong>classe</strong> é como um molde. Ela descreve como um tipo de objeto deve ser."
    },
    {
      "type": "p",
      "text": "Um <strong>objeto</strong> é uma instância concreta dessa classe."
    },
    {
      "type": "p",
      "text": "Pense na classe como a planta de uma casa. A planta não é uma casa real, mas descreve como uma casa pode ser construída. Cada casa construída a partir da planta é um objeto."
    },
    {
      "type": "p",
      "text": "Em Python:"
    },
    {
      "type": "code",
      "code": "class Aluno:\n    def __init__(self, nome, nota):\n        self.nome = nome\n        self.nota = nota\n\n    def exibir_dados(self):\n        print(f\"Aluno: {self.nome}\")\n        print(f\"Nota: {self.nota}\")"
    },
    {
      "type": "p",
      "text": "Agora podemos criar objetos:"
    },
    {
      "type": "code",
      "code": "aluno1 = Aluno(\"Ana\", 8.5)\naluno2 = Aluno(\"Bruno\", 6.0)\n\naluno1.exibir_dados()\naluno2.exibir_dados()"
    },
    {
      "type": "p",
      "text": "Aqui:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>Aluno</code> é a classe;",
        "<code>aluno1</code> e <code>aluno2</code> são objetos;",
        "<code>nome</code> e <code>nota</code> são atributos;",
        "<code>exibir_dados</code> é um método."
      ]
    },
    {
      "type": "h3",
      "text": "Exercício 1 — Identificando classe, objeto, atributo e método"
    },
    {
      "type": "p",
      "text": "Observe o código abaixo:"
    },
    {
      "type": "code",
      "code": "class Livro:\n    def __init__(self, titulo, autor, paginas):\n        self.titulo = titulo\n        self.autor = autor\n        self.paginas = paginas\n\n    def exibir_resumo(self):\n        print(f\"{self.titulo}, escrito por {self.autor}, possui {self.paginas} páginas.\")\n\nlivro1 = Livro(\"Dom Casmurro\", \"Machado de Assis\", 256)\nlivro1.exibir_resumo()"
    },
    {
      "type": "p",
      "text": "Responda:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Qual é o nome da classe?",
        "Qual é o nome do objeto criado?",
        "Quais são os atributos?",
        "Qual é o método além do <code>__init__</code>?",
        "O que aparece na tela ao executar o programa?"
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "3. O método <code>__init__</code> e o papel do <code>self</code>"
    },
    {
      "type": "p",
      "text": "O método <code>__init__</code> é executado automaticamente quando criamos um objeto."
    },
    {
      "type": "p",
      "text": "Ele é muito usado para inicializar os atributos do objeto."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "class Pessoa:\n    def __init__(self, nome, idade):\n        self.nome = nome\n        self.idade = idade"
    },
    {
      "type": "p",
      "text": "Quando fazemos:"
    },
    {
      "type": "code",
      "code": "pessoa = Pessoa(\"Carla\", 20)"
    },
    {
      "type": "p",
      "text": "Python chama o <code>__init__</code> automaticamente e passa os valores <code>\"Carla\"</code> e <code>20</code> para os parâmetros <code>nome</code> e <code>idade</code>."
    },
    {
      "type": "p",
      "text": "O <code>self</code> representa o próprio objeto que está sendo criado ou usado."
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
      "text": "estamos dizendo:"
    },
    {
      "type": "callout",
      "text": "Guarde dentro deste objeto um atributo chamado <code>nome</code>."
    },
    {
      "type": "p",
      "text": "Cada objeto tem seus próprios atributos."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "p1 = Pessoa(\"Carla\", 20)\np2 = Pessoa(\"Diego\", 25)\n\nprint(p1.nome)  # Carla\nprint(p2.nome)  # Diego"
    },
    {
      "type": "p",
      "text": "O atributo <code>nome</code> de <code>p1</code> é diferente do atributo <code>nome</code> de <code>p2</code>."
    },
    {
      "type": "h3",
      "text": "Exercício 2 — Criando sua primeira classe com estado"
    },
    {
      "type": "p",
      "text": "Crie uma classe chamada <code>Produto</code>."
    },
    {
      "type": "p",
      "text": "Ela deve ter os atributos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>nome</code>;",
        "<code>preco</code>;",
        "<code>quantidade</code>."
      ]
    },
    {
      "type": "p",
      "text": "Depois, crie um método chamado <code>exibir_dados</code>, que mostre as informações do produto."
    },
    {
      "type": "p",
      "text": "Exemplo de uso esperado:"
    },
    {
      "type": "code",
      "code": "produto = Produto(\"Caderno\", 15.90, 3)\nproduto.exibir_dados()"
    },
    {
      "type": "p",
      "text": "Saída esperada:"
    },
    {
      "type": "code",
      "code": "Produto: Caderno\nPreço: R$ 15.90\nQuantidade: 3"
    },
    {
      "type": "p",
      "text": "Desafio extra:"
    },
    {
      "type": "p",
      "text": "Crie um método chamado <code>valor_total</code>, que retorna o resultado de <code>preco * quantidade</code>."
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "4. Estado e comportamento"
    },
    {
      "type": "p",
      "text": "Em POO, chamamos de <strong>estado</strong> o conjunto de valores guardados dentro de um objeto."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "class Conta:\n    def __init__(self, titular, saldo):\n        self.titular = titular\n        self.saldo = saldo"
    },
    {
      "type": "p",
      "text": "Um objeto pode ter este estado:"
    },
    {
      "type": "code",
      "code": "conta = Conta(\"Ana\", 1000)"
    },
    {
      "type": "p",
      "text": "Nesse momento, o estado da conta é:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "titular: Ana;",
        "saldo: 1000."
      ]
    },
    {
      "type": "p",
      "text": "O <strong>comportamento</strong> é aquilo que o objeto sabe fazer."
    },
    {
      "type": "p",
      "text": "Por exemplo:"
    },
    {
      "type": "code",
      "code": "class Conta:\n    def __init__(self, titular, saldo):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        self.saldo += valor\n\n    def sacar(self, valor):\n        self.saldo -= valor"
    },
    {
      "type": "p",
      "text": "Agora a conta tem comportamentos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "depositar;",
        "sacar."
      ]
    },
    {
      "type": "p",
      "text": "Uma boa classe geralmente combina estado e comportamento de forma coerente."
    },
    {
      "type": "p",
      "text": "A classe <code>Conta</code> guarda o saldo e também oferece operações que fazem sentido para uma conta."
    },
    {
      "type": "h3",
      "text": "Exercício 3 — Estado e comportamento"
    },
    {
      "type": "p",
      "text": "Crie uma classe chamada <code>Personagem</code> para representar um personagem de jogo."
    },
    {
      "type": "p",
      "text": "A classe deve ter:"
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
        "<code>atacar</code>, que recebe outro personagem e reduz a vida dele de acordo com a força do atacante;",
        "<code>exibir_status</code>, que mostra nome, vida e força."
      ]
    },
    {
      "type": "p",
      "text": "Exemplo de uso:"
    },
    {
      "type": "code",
      "code": "p1 = Personagem(\"Guerreiro\", 100, 20)\np2 = Personagem(\"Goblin\", 60, 10)\n\np1.atacar(p2)\np2.exibir_status()"
    },
    {
      "type": "p",
      "text": "Pergunta para refletir:"
    },
    {
      "type": "quote",
      "text": "Qual atributo muda quando um personagem ataca outro?"
    },
    {
      "type": "hr"
    },
    {
      "type": "module",
      "num": "1",
      "label": "CONCEITO",
      "title": "O problema: público demais dá errado",
      "desc": "Por que deixar atributos livres quebra regras — e o que é, afinal, encapsulamento."
    },
    {
      "type": "h2",
      "text": "5. Antes do encapsulamento: qual problema pode acontecer?"
    },
    {
      "type": "p",
      "text": "Agora imagine esta classe:"
    },
    {
      "type": "code",
      "code": "class ContaBancaria:\n    def __init__(self, titular, saldo):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        self.saldo += valor\n\n    def sacar(self, valor):\n        self.saldo -= valor"
    },
    {
      "type": "p",
      "text": "Ela parece funcionar:"
    },
    {
      "type": "code",
      "code": "conta = ContaBancaria(\"Ana\", 1000)\nconta.depositar(200)\nconta.sacar(150)\n\nprint(conta.saldo)"
    },
    {
      "type": "p",
      "text": "Mas existe um problema."
    },
    {
      "type": "p",
      "text": "Como <code>saldo</code> está acessível diretamente, qualquer parte do programa pode fazer isto:"
    },
    {
      "type": "code",
      "code": "conta.saldo = -999999"
    },
    {
      "type": "p",
      "text": "Ou isto:"
    },
    {
      "type": "code",
      "code": "conta.saldo = \"muito dinheiro\""
    },
    {
      "type": "p",
      "text": "Ou ainda:"
    },
    {
      "type": "code",
      "code": "conta.depositar(-500)"
    },
    {
      "type": "p",
      "text": "Essas operações não fazem sentido para uma conta bancária."
    },
    {
      "type": "p",
      "text": "O saldo não deveria virar texto. Um depósito negativo não deveria ser aceito. Um saque talvez não deveria permitir saldo negativo, dependendo da regra do sistema."
    },
    {
      "type": "p",
      "text": "Esse é o tipo de problema que o encapsulamento ajuda a resolver."
    },
    {
      "type": "h3",
      "text": "Exercício 4 — Encontrando problemas em uma classe sem proteção"
    },
    {
      "type": "p",
      "text": "Analise o código:"
    },
    {
      "type": "code",
      "code": "class ContaBancaria:\n    def __init__(self, titular, saldo):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        self.saldo += valor\n\n    def sacar(self, valor):\n        self.saldo -= valor\n\nconta = ContaBancaria(\"João\", 100)\nconta.saldo = -500\nconta.depositar(-200)\nconta.sacar(1000)\nprint(conta.saldo)"
    },
    {
      "type": "p",
      "text": "Responda:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "O código gera erro de execução?",
        "Mesmo que rode, o resultado faz sentido?",
        "Quais regras de negócio estão sendo quebradas?",
        "Que mudanças você faria para evitar esses problemas?"
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "6. O que é encapsulamento?"
    },
    {
      "type": "p",
      "text": "<strong>Encapsulamento</strong> é o princípio de proteger os dados internos de um objeto e controlar como esses dados podem ser acessados ou modificados."
    },
    {
      "type": "p",
      "text": "Em vez de permitir que qualquer pessoa altere diretamente os atributos, a classe oferece métodos apropriados."
    },
    {
      "type": "p",
      "text": "A ideia é:"
    },
    {
      "type": "callout",
      "text": "O objeto deve proteger seu próprio estado."
    },
    {
      "type": "p",
      "text": "Em outras palavras:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "os atributos internos não devem ser modificados de qualquer jeito;",
        "as alterações devem passar por métodos que validam as regras;",
        "quem usa a classe não precisa conhecer todos os detalhes internos dela;",
        "a classe oferece uma interface pública segura."
      ]
    },
    {
      "type": "p",
      "text": "No exemplo da conta bancária, em vez de permitir isto:"
    },
    {
      "type": "code",
      "code": "conta.saldo = -500"
    },
    {
      "type": "p",
      "text": "queremos que a alteração aconteça por métodos como:"
    },
    {
      "type": "code",
      "code": "conta.depositar(100)\nconta.sacar(50)"
    },
    {
      "type": "p",
      "text": "Assim, a própria classe pode verificar se o valor é válido."
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "7. Interface pública e implementação interna"
    },
    {
      "type": "p",
      "text": "Uma ideia muito importante em encapsulamento é separar:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<strong>interface pública</strong>;",
        "<strong>implementação interna</strong>."
      ]
    },
    {
      "type": "p",
      "text": "A interface pública é aquilo que outros códigos podem usar."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "conta.depositar(100)\nconta.sacar(50)\nconta.consultar_saldo()"
    },
    {
      "type": "p",
      "text": "A implementação interna é como a classe guarda e manipula seus dados por dentro."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "self._saldo"
    },
    {
      "type": "p",
      "text": "Quem usa a classe não precisa saber exatamente como o saldo é armazenado. Só precisa saber quais métodos estão disponíveis."
    },
    {
      "type": "p",
      "text": "Isso permite mudar a parte interna da classe sem quebrar o restante do programa."
    },
    {
      "type": "h3",
      "text": "Analogia didática"
    },
    {
      "type": "p",
      "text": "Pense em um caixa eletrônico."
    },
    {
      "type": "p",
      "text": "Você não acessa diretamente o dinheiro dentro do banco. Você usa uma interface:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "inserir cartão;",
        "digitar senha;",
        "consultar saldo;",
        "sacar;",
        "depositar."
      ]
    },
    {
      "type": "p",
      "text": "O funcionamento interno é escondido. Você não precisa saber como o banco registra a operação por dentro."
    },
    {
      "type": "p",
      "text": "Em POO, encapsulamento funciona de forma parecida."
    },
    {
      "type": "h3",
      "text": "Exercício 5 — Interface pública"
    },
    {
      "type": "p",
      "text": "Imagine uma classe <code>ControleRemoto</code>."
    },
    {
      "type": "p",
      "text": "Liste quais métodos poderiam fazer parte da interface pública dessa classe."
    },
    {
      "type": "p",
      "text": "Agora responda:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "O usuário do controle precisa saber como o circuito interno funciona?",
        "O usuário deveria alterar diretamente o volume interno sem usar botões/métodos?",
        "Que vantagens existem em obrigar o uso dos métodos?"
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "module",
      "num": "2",
      "label": "PRÁTICA",
      "title": "Mecanismos em Python: esconder e validar",
      "desc": "A convenção com _, métodos que validam regras, invariantes e o name mangling com __."
    },
    {
      "type": "h2",
      "text": "8. Encapsulamento em Python: convenção com <code>_</code>"
    },
    {
      "type": "p",
      "text": "Em algumas linguagens, como Java, existem palavras-chave como <code>private</code>, <code>public</code> e <code>protected</code>."
    },
    {
      "type": "p",
      "text": "Em Python, a filosofia é um pouco diferente."
    },
    {
      "type": "p",
      "text": "Python não impede totalmente o acesso a atributos internos, mas usa <strong>convenções</strong>."
    },
    {
      "type": "p",
      "text": "A principal convenção é:"
    },
    {
      "type": "callout",
      "text": "Um atributo começando com um underline, como <code>_saldo</code>, indica que ele deve ser tratado como interno."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "class ContaBancaria:\n    def __init__(self, titular, saldo_inicial):\n        self.titular = titular\n        self._saldo = saldo_inicial\n\n    def consultar_saldo(self):\n        return self._saldo"
    },
    {
      "type": "p",
      "text": "O atributo <code>_saldo</code> ainda pode ser acessado diretamente, mas a mensagem para outros programadores é clara:"
    },
    {
      "type": "callout",
      "text": "Este atributo é interno. Não mexa diretamente nele se não souber o que está fazendo."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "conta = ContaBancaria(\"Ana\", 1000)\nprint(conta.consultar_saldo())"
    },
    {
      "type": "p",
      "text": "Uso recomendado:"
    },
    {
      "type": "code",
      "code": "conta.consultar_saldo()"
    },
    {
      "type": "p",
      "text": "Uso não recomendado:"
    },
    {
      "type": "code",
      "code": "conta._saldo"
    },
    {
      "type": "p",
      "text": "O underline simples não é uma barreira de segurança absoluta. Ele é uma convenção de projeto."
    },
    {
      "type": "h3",
      "text": "Exercício 6 — Usando atributo interno com <code>_</code>"
    },
    {
      "type": "p",
      "text": "Reescreva a classe <code>Produto</code> usando <code>_preco</code> como atributo interno."
    },
    {
      "type": "p",
      "text": "A classe deve ter:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>nome</code> público;",
        "<code>_preco</code> interno;",
        "método <code>exibir_preco</code>, que mostra o preço;",
        "método <code>alterar_preco</code>, que só permite valores maiores que zero."
      ]
    },
    {
      "type": "p",
      "text": "Exemplo de uso:"
    },
    {
      "type": "code",
      "code": "produto = Produto(\"Caneta\", 2.50)\nproduto.exibir_preco()\nproduto.alterar_preco(3.00)\nproduto.exibir_preco()"
    },
    {
      "type": "p",
      "text": "Teste também:"
    },
    {
      "type": "code",
      "code": "produto.alterar_preco(-10)"
    },
    {
      "type": "p",
      "text": "Pergunta:"
    },
    {
      "type": "quote",
      "text": "O que deve acontecer quando o preço informado for inválido?"
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "9. Encapsulando regras: métodos que validam"
    },
    {
      "type": "p",
      "text": "Encapsulamento não é apenas colocar underline no nome do atributo."
    },
    {
      "type": "p",
      "text": "O mais importante é colocar as regras dentro da própria classe."
    },
    {
      "type": "p",
      "text": "Veja uma versão melhor da classe <code>ContaBancaria</code>:"
    },
    {
      "type": "code",
      "code": "class ContaBancaria:\n    def __init__(self, titular, saldo_inicial=0):\n        self.titular = titular\n        self._saldo = saldo_inicial\n\n    def depositar(self, valor):\n        if valor <= 0:\n            print(\"Erro: o valor do depósito deve ser positivo.\")\n            return\n\n        self._saldo += valor\n\n    def sacar(self, valor):\n        if valor <= 0:\n            print(\"Erro: o valor do saque deve ser positivo.\")\n            return\n\n        if valor > self._saldo:\n            print(\"Erro: saldo insuficiente.\")\n            return\n\n        self._saldo -= valor\n\n    def consultar_saldo(self):\n        return self._saldo"
    },
    {
      "type": "callout",
      "text": "<code>return</code> sem nenhum valor encerra o método imediatamente, sem fazer mais nada. Aqui ele serve para interromper a operação quando o valor for inválido — o saldo não é alterado, e a execução volta para quem chamou o método."
    },
    {
      "type": "p",
      "text": "Agora o saldo não deve ser alterado diretamente."
    },
    {
      "type": "p",
      "text": "As operações passam por métodos:"
    },
    {
      "type": "code",
      "code": "conta = ContaBancaria(\"Ana\", 1000)\n\nconta.depositar(200)\nconta.sacar(150)\n\nprint(conta.consultar_saldo())"
    },
    {
      "type": "p",
      "text": "Se alguém tentar sacar mais do que tem:"
    },
    {
      "type": "code",
      "code": "conta.sacar(5000)"
    },
    {
      "type": "p",
      "text": "A classe impede a operação."
    },
    {
      "type": "p",
      "text": "Isso é encapsulamento na prática:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "o saldo está guardado internamente;",
        "a classe oferece operações públicas;",
        "cada operação verifica regras antes de alterar o estado."
      ]
    },
    {
      "type": "h3",
      "text": "Exercício 7 — Melhorando a conta bancária"
    },
    {
      "type": "p",
      "text": "Implemente a classe <code>ContaBancaria</code> com as seguintes regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "O titular deve ser recebido no construtor.",
        "O saldo inicial deve começar em zero por padrão.",
        "O atributo de saldo deve se chamar <code>_saldo</code>.",
        "O método <code>depositar</code> deve aceitar apenas valores positivos.",
        "O método <code>sacar</code> deve aceitar apenas valores positivos.",
        "O método <code>sacar</code> não deve permitir saque maior que o saldo.",
        "O método <code>consultar_saldo</code> deve retornar o saldo atual."
      ]
    },
    {
      "type": "p",
      "text": "Depois, teste:"
    },
    {
      "type": "code",
      "code": "conta = ContaBancaria(\"Maria\")\nconta.depositar(500)\nconta.sacar(200)\nprint(conta.consultar_saldo())\n\nconta.sacar(1000)\nconta.depositar(-50)"
    },
    {
      "type": "p",
      "text": "Perguntas:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Qual deve ser o saldo final?",
        "Que mensagens de erro devem aparecer?",
        "Por que é melhor usar <code>depositar</code> e <code>sacar</code> do que alterar <code>_saldo</code> diretamente?"
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "10. Invariantes: regras que sempre devem ser verdadeiras"
    },
    {
      "type": "p",
      "text": "Uma palavra importante em POO é <strong>invariante</strong>."
    },
    {
      "type": "p",
      "text": "Uma invariante é uma regra que deve continuar verdadeira durante a vida do objeto."
    },
    {
      "type": "p",
      "text": "Exemplos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "Uma conta bancária não pode ter saldo negativo.",
        "Um produto não pode ter preço menor ou igual a zero.",
        "Um aluno não pode ter nota menor que 0 nem maior que 10.",
        "Um personagem de jogo não pode ter vida abaixo de 0."
      ]
    },
    {
      "type": "p",
      "text": "O encapsulamento ajuda a proteger essas regras."
    },
    {
      "type": "p",
      "text": "Se os atributos ficam totalmente livres, qualquer parte do programa pode quebrar a regra."
    },
    {
      "type": "p",
      "text": "Exemplo ruim:"
    },
    {
      "type": "code",
      "code": "aluno.nota = 999"
    },
    {
      "type": "p",
      "text": "Exemplo melhor:"
    },
    {
      "type": "code",
      "code": "aluno.alterar_nota(8.5)"
    },
    {
      "type": "p",
      "text": "Dentro de <code>alterar_nota</code>, a classe verifica se a nota está entre 0 e 10."
    },
    {
      "type": "h3",
      "text": "Exercício 8 — Protegendo a nota de um aluno"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>Aluno</code> com:"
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
        "<code>_nota</code>."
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
        "<code>alterar_nota(nova_nota)</code>;",
        "<code>consultar_nota()</code>;",
        "<code>verificar_situacao()</code>."
      ]
    },
    {
      "type": "p",
      "text": "Regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "A nota só pode estar entre 0 e 10.",
        "Se a nota for inválida, ela não deve ser alterada.",
        "Se a nota for maior ou igual a 7, o aluno está aprovado.",
        "Se a nota for menor que 7, o aluno está em recuperação ou reprovado, conforme a regra que o professor definir."
      ]
    },
    {
      "type": "p",
      "text": "Exemplo de teste:"
    },
    {
      "type": "code",
      "code": "aluno = Aluno(\"Lucas\", 8)\nprint(aluno.consultar_nota())\n\naluno.alterar_nota(12)\nprint(aluno.consultar_nota())\n\naluno.alterar_nota(6.5)\nprint(aluno.verificar_situacao())"
    },
    {
      "type": "p",
      "text": "Pergunta:"
    },
    {
      "type": "quote",
      "text": "Por que a nota não deveria ser alterada diretamente com <code>aluno._nota = 12</code>?"
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "11. Atributos com <code>__</code>: name mangling"
    },
    {
      "type": "p",
      "text": "Python também permite usar dois underlines no início de um atributo:"
    },
    {
      "type": "code",
      "code": "self.__saldo"
    },
    {
      "type": "p",
      "text": "Isso ativa um mecanismo chamado <strong>name mangling</strong>."
    },
    {
      "type": "p",
      "text": "Na prática, Python muda internamente o nome do atributo para dificultar o acesso direto."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "class Conta:\n    def __init__(self):\n        self.__saldo = 0\n\n    def depositar(self, valor):\n        self.__saldo += valor\n\n    def consultar_saldo(self):\n        return self.__saldo"
    },
    {
      "type": "p",
      "text": "Uso:"
    },
    {
      "type": "code",
      "code": "conta = Conta()\nconta.depositar(100)\nprint(conta.consultar_saldo())"
    },
    {
      "type": "p",
      "text": "Se tentarmos acessar diretamente:"
    },
    {
      "type": "code",
      "code": "print(conta.__saldo)"
    },
    {
      "type": "p",
      "text": "Isso gera erro, porque o atributo não está disponível com esse nome fora da classe."
    },
    {
      "type": "p",
      "text": "Mas atenção: isso não significa segurança absoluta. Em Python, ainda é possível acessar o atributo por outro nome interno, se a pessoa souber como funciona o name mangling."
    },
    {
      "type": "p",
      "text": "Por isso, em Python, usamos <code>__</code> principalmente quando queremos evitar conflitos de nomes, especialmente em herança."
    },
    {
      "type": "p",
      "text": "Na maioria dos casos didáticos e práticos, <code>_atributo</code> já comunica bem que o atributo é interno."
    },
    {
      "type": "h3",
      "text": "Exercício 9 — Comparando <code>_</code> e <code>__</code>"
    },
    {
      "type": "p",
      "text": "Crie duas classes simples:"
    },
    {
      "type": "code",
      "code": "class ExemploA:\n    def __init__(self):\n        self._valor = 10\n\nclass ExemploB:\n    def __init__(self):\n        self.__valor = 20"
    },
    {
      "type": "p",
      "text": "Depois teste:"
    },
    {
      "type": "code",
      "code": "obj_a = ExemploA()\nobj_b = ExemploB()\n\nprint(obj_a._valor)\nprint(obj_b.__valor)"
    },
    {
      "type": "p",
      "text": "Responda:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "O acesso a <code>obj_a._valor</code> funciona?",
        "O acesso a <code>obj_b.__valor</code> funciona?",
        "Qual erro aparece no segundo caso?",
        "Mesmo assim, por que não devemos pensar em <code>__</code> como segurança absoluta?"
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "module",
      "num": "3",
      "label": "PRÁTICA",
      "title": "Acesso controlado: do getter/setter ao @property",
      "desc": "Controlar leitura e escrita mantendo uma sintaxe simples, com propriedades e somente leitura."
    },
    {
      "type": "h2",
      "text": "12. Getters e setters: a forma tradicional"
    },
    {
      "type": "p",
      "text": "Em muitas linguagens, é comum criar métodos chamados getters e setters."
    },
    {
      "type": "p",
      "text": "Um <strong>getter</strong> é um método usado para consultar um valor."
    },
    {
      "type": "p",
      "text": "Um <strong>setter</strong> é um método usado para alterar um valor."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "class Produto:\n    def __init__(self, nome, preco):\n        self.nome = nome\n        self._preco = preco\n\n    def get_preco(self):\n        return self._preco\n\n    def set_preco(self, novo_preco):\n        if novo_preco <= 0:\n            print(\"Erro: preço deve ser positivo.\")\n            return\n\n        self._preco = novo_preco"
    },
    {
      "type": "p",
      "text": "Uso:"
    },
    {
      "type": "code",
      "code": "produto = Produto(\"Mouse\", 50)\n\nprint(produto.get_preco())\nproduto.set_preco(60)\nprint(produto.get_preco())"
    },
    {
      "type": "p",
      "text": "Essa abordagem funciona."
    },
    {
      "type": "p",
      "text": "Mas em Python, existe uma forma mais elegante e comum: usar <code>property</code>."
    },
    {
      "type": "p",
      "text": "Antes de chegar nela, é importante entender a ideia: o acesso e a alteração passam por métodos, permitindo validação."
    },
    {
      "type": "h3",
      "text": "Exercício 10 — Criando getter e setter manualmente"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>Funcionario</code>."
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
        "<code>_salario</code>."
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
        "<code>get_salario()</code>;",
        "<code>set_salario(novo_salario)</code>."
      ]
    },
    {
      "type": "p",
      "text": "Regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "O salário deve ser maior que zero.",
        "Se o valor for inválido, o salário não deve ser alterado.",
        "Crie um método <code>exibir_dados()</code>."
      ]
    },
    {
      "type": "p",
      "text": "Teste:"
    },
    {
      "type": "code",
      "code": "funcionario = Funcionario(\"Paula\", 2500)\nfuncionario.exibir_dados()\n\nfuncionario.set_salario(3000)\nfuncionario.exibir_dados()\n\nfuncionario.set_salario(-100)\nfuncionario.exibir_dados()"
    },
    {
      "type": "p",
      "text": "Pergunta:"
    },
    {
      "type": "quote",
      "text": "Qual é a vantagem de passar pelo método <code>set_salario</code>?"
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "13. <code>@property</code>: o jeito mais pythônico"
    },
    {
      "type": "p",
      "text": "Em Python, podemos usar <code>@property</code> para criar um acesso controlado a um atributo que parece acesso direto."
    },
    {
      "type": "p",
      "text": "Mas antes, um detalhe sobre a sintaxe: o símbolo <code>@</code> antes de um nome é chamado de <strong>decorador</strong>."
    },
    {
      "type": "callout",
      "text": "Um decorador modifica o comportamento de um método. <code>@property</code> transforma um método comum em uma propriedade — algo que parece um atributo normal, mas executa código quando é acessado."
    },
    {
      "type": "p",
      "text": "Vamos começar pelo caso mais simples: uma propriedade somente de leitura."
    },
    {
      "type": "code",
      "code": "class Produto:\n    def __init__(self, nome, preco):\n        self.nome = nome\n        self._preco = preco\n\n    @property\n    def preco(self):\n        return self._preco"
    },
    {
      "type": "p",
      "text": "Agora podemos ler o preço assim:"
    },
    {
      "type": "code",
      "code": "produto = Produto(\"Teclado\", 120)\nprint(produto.preco)  # 120"
    },
    {
      "type": "p",
      "text": "Parece acesso direto ao atributo, mas na verdade Python chama o método marcado com <code>@property</code>."
    },
    {
      "type": "p",
      "text": "O valor em si continua guardado em <code>self._preco</code>. O <code>@property</code> cria uma forma de acessá-lo de fora sem expor o atributo interno diretamente."
    },
    {
      "type": "p",
      "text": "Nessa versão, <code>preco</code> é somente leitura. Se alguém tentar atribuir um valor:"
    },
    {
      "type": "code",
      "code": "produto.preco = 200"
    },
    {
      "type": "p",
      "text": "Python lança um erro imediatamente: <code>AttributeError: can't set attribute</code>."
    },
    {
      "type": "p",
      "text": "E se quisermos também controlar a escrita — validar o valor antes de aceitar? Para isso, podemos adicionar um <strong>setter</strong>."
    },
    {
      "type": "callout",
      "text": "O setter é opcional. <code>@property</code> sozinho já é útil e completo quando você só quer controlar a leitura. O setter existe apenas quando você também quer permitir a escrita com validação."
    },
    {
      "type": "code",
      "code": "class Produto:\n    def __init__(self, nome, preco):\n        self.nome = nome\n        self._preco = preco\n\n    @property\n    def preco(self):\n        return self._preco\n\n    @preco.setter\n    def preco(self, novo_preco):\n        if novo_preco <= 0:\n            print(\"Erro: o preço deve ser maior que zero.\")\n            return\n\n        self._preco = novo_preco"
    },
    {
      "type": "p",
      "text": "O <code>@preco.setter</code> define o que acontece quando alguém faz <code>produto.preco = 150</code>."
    },
    {
      "type": "p",
      "text": "Agora podemos usar assim:"
    },
    {
      "type": "code",
      "code": "produto = Produto(\"Teclado\", 120)\n\nprint(produto.preco)    # 120\nproduto.preco = 150\nprint(produto.preco)    # 150\n\nproduto.preco = -10     # Erro: o preço deve ser maior que zero.\nprint(produto.preco)    # ainda 150"
    },
    {
      "type": "p",
      "text": "O mapeamento completo fica assim:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>produto.preco</code> (leitura) → Python chama o método marcado com <code>@property</code>;",
        "<code>produto.preco = 150</code> (atribuição) → Python chama o método marcado com <code>@preco.setter</code>;",
        "<code>self._preco</code> → onde o valor fica guardado de verdade."
      ]
    },
    {
      "type": "p",
      "text": "Isso permite manter uma sintaxe simples e, ao mesmo tempo, proteger as regras."
    },
    {
      "type": "h3",
      "text": "Exercício 11 — Usando <code>@property</code> em Produto"
    },
    {
      "type": "p",
      "text": "Implemente a classe <code>Produto</code> com:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "atributo <code>nome</code>;",
        "propriedade <code>preco</code>;",
        "validação para impedir preço menor ou igual a zero;",
        "método <code>aplicar_desconto(percentual)</code>."
      ]
    },
    {
      "type": "p",
      "text": "Regras para o desconto:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "O percentual deve estar entre 0 e 100.",
        "O novo preço deve ser calculado com base no percentual.",
        "A alteração do preço deve passar pela propriedade <code>preco</code>."
      ]
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "produto = Produto(\"Mochila\", 200)\nproduto.aplicar_desconto(10)\nprint(produto.preco)  # 180"
    },
    {
      "type": "p",
      "text": "Teste também:"
    },
    {
      "type": "code",
      "code": "produto.preco = -50"
    },
    {
      "type": "p",
      "text": "Pergunta:"
    },
    {
      "type": "quote",
      "text": "O que deve acontecer quando o preço for inválido? Por quê?"
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "14. Propriedade somente leitura"
    },
    {
      "type": "p",
      "text": "Nem todo atributo deve poder ser alterado livremente."
    },
    {
      "type": "p",
      "text": "Às vezes, queremos permitir consulta, mas não alteração direta."
    },
    {
      "type": "p",
      "text": "Exemplo: imagine uma conta bancária em que o saldo pode ser consultado, mas só pode mudar por depósito ou saque."
    },
    {
      "type": "p",
      "text": "Podemos fazer assim:"
    },
    {
      "type": "code",
      "code": "class ContaBancaria:\n    def __init__(self, titular):\n        self.titular = titular\n        self._saldo = 0\n\n    @property\n    def saldo(self):\n        return self._saldo\n\n    def depositar(self, valor):\n        if valor <= 0:\n            print(\"Erro: o depósito deve ser positivo.\")\n            return\n        self._saldo += valor\n\n    def sacar(self, valor):\n        if valor <= 0:\n            print(\"Erro: o saque deve ser positivo.\")\n            return\n        if valor > self._saldo:\n            print(\"Erro: saldo insuficiente.\")\n            return\n        self._saldo -= valor"
    },
    {
      "type": "p",
      "text": "Uso:"
    },
    {
      "type": "code",
      "code": "conta = ContaBancaria(\"Ana\")\nconta.depositar(100)\nprint(conta.saldo)"
    },
    {
      "type": "p",
      "text": "Mas isto não funciona:"
    },
    {
      "type": "code",
      "code": "conta.saldo = 9999"
    },
    {
      "type": "p",
      "text": "Como não criamos um setter para <code>saldo</code>, essa propriedade é somente leitura. Python lança um erro imediatamente:"
    },
    {
      "type": "code",
      "code": "AttributeError: can't set attribute"
    },
    {
      "type": "p",
      "text": "Isso é útil quando queremos permitir que o usuário veja o valor, mas não altere diretamente."
    },
    {
      "type": "h3",
      "text": "Exercício 12 — Criando propriedade somente leitura"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>Pedido</code>."
    },
    {
      "type": "p",
      "text": "Atributos internos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>_itens</code>, uma lista de preços;",
        "<code>_total</code> ou cálculo do total a partir da lista."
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
        "<code>adicionar_item(preco)</code>;",
        "propriedade <code>total</code> somente leitura."
      ]
    },
    {
      "type": "p",
      "text": "Regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "O preço de um item deve ser maior que zero.",
        "O total não deve ser alterado diretamente.",
        "O total deve refletir a soma dos itens adicionados."
      ]
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "pedido = Pedido()\npedido.adicionar_item(30)\npedido.adicionar_item(20)\n\nprint(pedido.total)  # 50"
    },
    {
      "type": "p",
      "text": "Teste:"
    },
    {
      "type": "code",
      "code": "pedido.total = 999"
    },
    {
      "type": "p",
      "text": "Pergunta:"
    },
    {
      "type": "quote",
      "text": "Por que faz sentido impedir a alteração direta do total?"
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "15. Encapsulamento também protege mudanças futuras"
    },
    {
      "type": "p",
      "text": "Encapsulamento não serve apenas para impedir valores errados."
    },
    {
      "type": "p",
      "text": "Ele também ajuda a mudar o funcionamento interno da classe sem afetar quem usa a classe."
    },
    {
      "type": "p",
      "text": "Imagine que temos este uso:"
    },
    {
      "type": "code",
      "code": "print(conta.saldo)"
    },
    {
      "type": "p",
      "text": "Se <code>saldo</code> for uma propriedade, podemos mudar como o saldo é calculado internamente sem mudar esse uso."
    },
    {
      "type": "p",
      "text": "Por exemplo, hoje a classe pode guardar:"
    },
    {
      "type": "code",
      "code": "self._saldo"
    },
    {
      "type": "p",
      "text": "Mas amanhã pode guardar uma lista de movimentações:"
    },
    {
      "type": "code",
      "code": "self._movimentacoes = []"
    },
    {
      "type": "p",
      "text": "E calcular o saldo assim:"
    },
    {
      "type": "code",
      "code": "    @property\n    def saldo(self):\n        return sum(self._movimentacoes)"
    },
    {
      "type": "p",
      "text": "Quem usa a classe continua fazendo:"
    },
    {
      "type": "code",
      "code": "print(conta.saldo)"
    },
    {
      "type": "p",
      "text": "A interface pública não mudou, mesmo que a implementação interna tenha mudado."
    },
    {
      "type": "p",
      "text": "Esse é um dos grandes benefícios do encapsulamento."
    },
    {
      "type": "h3",
      "text": "Exercício 13 — Mudando a implementação interna"
    },
    {
      "type": "p",
      "text": "Crie uma nova versão de <code>ContaBancaria</code>."
    },
    {
      "type": "p",
      "text": "Em vez de guardar apenas <code>_saldo</code>, guarde uma lista chamada <code>_movimentacoes</code>."
    },
    {
      "type": "p",
      "text": "Regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Cada depósito deve adicionar um valor positivo na lista.",
        "Cada saque deve adicionar um valor negativo na lista.",
        "A propriedade <code>saldo</code> deve retornar a soma da lista.",
        "O saque só deve acontecer se houver saldo suficiente."
      ]
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "conta = ContaBancaria(\"Bruna\")\nconta.depositar(100)\nconta.sacar(30)\n\nprint(conta.saldo)  # 70"
    },
    {
      "type": "p",
      "text": "Pergunta:"
    },
    {
      "type": "quote",
      "text": "Quem usa a classe precisa saber que agora existe uma lista de movimentações por dentro?"
    },
    {
      "type": "hr"
    },
    {
      "type": "module",
      "num": "4",
      "label": "APROFUNDAMENTO",
      "title": "Robustez: métodos internos e erros bem comunicados",
      "desc": "Métodos internos, raise ValueError e um exemplo completo juntando tudo."
    },
    {
      "type": "h2",
      "text": "16. Métodos públicos e métodos internos"
    },
    {
      "type": "p",
      "text": "Assim como atributos, métodos também podem ser públicos ou internos por convenção."
    },
    {
      "type": "p",
      "text": "Um método público é feito para ser usado por quem está fora da classe."
    },
    {
      "type": "p",
      "text": "Um método interno é um método auxiliar, usado pela própria classe."
    },
    {
      "type": "p",
      "text": "Em Python, usamos underline para indicar método interno:"
    },
    {
      "type": "code",
      "code": "class Usuario:\n    def __init__(self, nome, senha):\n        self.nome = nome\n        self._senha = senha\n\n    def alterar_senha(self, senha_atual, nova_senha):\n        if not self._senha_correta(senha_atual):\n            print(\"Senha atual incorreta.\")\n            return\n\n        self._senha = nova_senha\n        print(\"Senha alterada com sucesso.\")\n\n    def _senha_correta(self, senha_informada):\n        return senha_informada == self._senha"
    },
    {
      "type": "p",
      "text": "O método <code>alterar_senha</code> é público."
    },
    {
      "type": "p",
      "text": "O método <code>_senha_correta</code> é interno."
    },
    {
      "type": "p",
      "text": "Quem usa a classe deveria chamar:"
    },
    {
      "type": "code",
      "code": "usuario.alterar_senha(\"123\", \"456\")"
    },
    {
      "type": "p",
      "text": "E não:"
    },
    {
      "type": "code",
      "code": "usuario._senha_correta(\"123\")"
    },
    {
      "type": "p",
      "text": "A existência do método interno é um detalhe de implementação."
    },
    {
      "type": "h3",
      "text": "Exercício 14 — Criando método interno"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>CadastroUsuario</code>."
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
        "<code>_email</code>."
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
        "<code>alterar_email(novo_email)</code>;",
        "<code>_email_valido(email)</code>."
      ]
    },
    {
      "type": "p",
      "text": "Regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "O método <code>_email_valido</code> deve verificar se o e-mail possui <code>@</code> e <code>.</code>.",
        "O método <code>alterar_email</code> só deve alterar o e-mail se ele for válido.",
        "Crie uma propriedade somente leitura chamada <code>email</code>."
      ]
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "usuario = CadastroUsuario(\"Rafaela\", \"rafa@email.com\")\nprint(usuario.email)\n\nusuario.alterar_email(\"email_invalido\")\nprint(usuario.email)\n\nusuario.alterar_email(\"novo@email.com\")\nprint(usuario.email)"
    },
    {
      "type": "p",
      "text": "Pergunta:"
    },
    {
      "type": "quote",
      "text": "Por que <code>_email_valido</code> deve ser interno?"
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "17. Erros, mensagens e <code>raise ValueError</code>"
    },
    {
      "type": "p",
      "text": "Nos exemplos anteriores, às vezes usamos <code>print</code> para mostrar erros."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "if valor <= 0:\n    print(\"Erro: valor inválido.\")\n    return"
    },
    {
      "type": "p",
      "text": "Isso é simples para começar, mas em programas maiores é mais comum lançar exceções."
    },
    {
      "type": "p",
      "text": "Exemplo:"
    },
    {
      "type": "code",
      "code": "if valor <= 0:\n    raise ValueError(\"Valor deve ser positivo.\")"
    },
    {
      "type": "p",
      "text": "A exceção interrompe aquela operação e informa que algo inválido aconteceu."
    },
    {
      "type": "p",
      "text": "Exemplo completo:"
    },
    {
      "type": "code",
      "code": "class Produto:\n    def __init__(self, nome, preco):\n        self.nome = nome\n        self.preco = preco\n\n    @property\n    def preco(self):\n        return self._preco\n\n    @preco.setter\n    def preco(self, valor):\n        if valor <= 0:\n            raise ValueError(\"Preço deve ser maior que zero.\")\n        self._preco = valor"
    },
    {
      "type": "p",
      "text": "Teste:"
    },
    {
      "type": "code",
      "code": "produto = Produto(\"Lápis\", -2)"
    },
    {
      "type": "p",
      "text": "O programa gera um erro do tipo <code>ValueError</code>."
    },
    {
      "type": "p",
      "text": "Isso deixa claro que o valor informado não respeita a regra da classe."
    },
    {
      "type": "h3",
      "text": "Exercício 15 — Trocando <code>print</code> por exceção"
    },
    {
      "type": "p",
      "text": "Pegue uma classe que você já criou nesta apostila, como <code>ContaBancaria</code>, <code>Produto</code> ou <code>Aluno</code>."
    },
    {
      "type": "p",
      "text": "Modifique as validações para usar <code>raise ValueError</code> em vez de apenas <code>print</code>."
    },
    {
      "type": "p",
      "text": "Depois, teste com <code>try</code> e <code>except</code>:"
    },
    {
      "type": "code",
      "code": "try:\n    produto = Produto(\"Borracha\", -1)\nexcept ValueError as erro:\n    print(f\"Erro encontrado: {erro}\")"
    },
    {
      "type": "p",
      "text": "Perguntas:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Qual é a vantagem de usar exceções?",
        "O programa fica mais fácil de testar?",
        "O erro fica mais claro para quem usa a classe?"
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "18. Exemplo completo: ContaBancaria encapsulada"
    },
    {
      "type": "p",
      "text": "Agora vamos juntar várias ideias."
    },
    {
      "type": "code",
      "code": "class ContaBancaria:\n    def __init__(self, titular):\n        self.titular = titular\n        self._movimentacoes = []\n\n    @property\n    def saldo(self):\n        return sum(self._movimentacoes)\n\n    def depositar(self, valor):\n        self._validar_valor_positivo(valor)\n        self._movimentacoes.append(valor)\n\n    def sacar(self, valor):\n        self._validar_valor_positivo(valor)\n\n        if valor > self.saldo:\n            raise ValueError(\"Saldo insuficiente.\")\n\n        self._movimentacoes.append(-valor)\n\n    def exibir_extrato(self):\n        print(f\"Extrato de {self.titular}\")\n        print(\"Movimentações:\")\n\n        for movimento in self._movimentacoes:\n            print(f\"R$ {movimento:.2f}\")\n\n        print(f\"Saldo atual: R$ {self.saldo:.2f}\")\n\n    def _validar_valor_positivo(self, valor):\n        if valor <= 0:\n            raise ValueError(\"O valor deve ser positivo.\")"
    },
    {
      "type": "p",
      "text": "Uso:"
    },
    {
      "type": "code",
      "code": "conta = ContaBancaria(\"Ana\")\nconta.depositar(500)\nconta.sacar(120)\nconta.depositar(80)\n\nconta.exibir_extrato()"
    },
    {
      "type": "p",
      "text": "Nesta classe:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>titular</code> é público;",
        "<code>_movimentacoes</code> é interno;",
        "<code>saldo</code> é propriedade somente leitura;",
        "<code>depositar</code>, <code>sacar</code> e <code>exibir_extrato</code> são métodos públicos;",
        "<code>_validar_valor_positivo</code> é método interno;",
        "a classe protege suas regras."
      ]
    },
    {
      "type": "h3",
      "text": "Exercício 16 — Explicando o código completo"
    },
    {
      "type": "p",
      "text": "Leia a classe <code>ContaBancaria</code> completa e responda:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Por que <code>_movimentacoes</code> começa com underline?",
        "Por que <code>saldo</code> é uma propriedade?",
        "Por que <code>saldo</code> não tem setter?",
        "Qual método impede depósito negativo?",
        "Qual método impede saque maior que o saldo?",
        "O que aconteceria se outra parte do programa alterasse <code>_movimentacoes</code> diretamente?"
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "module",
      "num": "5",
      "label": "PROJETO",
      "title": "Projetos e fechamento",
      "desc": "Aplicar encapsulamento em projetos práticos e revisar os erros mais comuns."
    },
    {
      "type": "h2",
      "text": "19. Projeto prático guiado: Sistema de Biblioteca"
    },
    {
      "type": "p",
      "text": "Agora vamos aplicar encapsulamento em um contexto diferente."
    },
    {
      "type": "p",
      "text": "Queremos criar uma classe <code>Livro</code>."
    },
    {
      "type": "p",
      "text": "Regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Um livro tem título e autor.",
        "Um livro pode estar disponível ou emprestado.",
        "Não deve ser possível emprestar um livro que já está emprestado.",
        "Não deve ser possível devolver um livro que já está disponível.",
        "O estado interno deve ser protegido."
      ]
    },
    {
      "type": "p",
      "text": "Implementação inicial:"
    },
    {
      "type": "code",
      "code": "class Livro:\n    def __init__(self, titulo, autor):\n        self.titulo = titulo\n        self.autor = autor\n        self._disponivel = True\n\n    @property\n    def disponivel(self):\n        return self._disponivel\n\n    def emprestar(self):\n        if not self._disponivel:\n            raise ValueError(\"O livro já está emprestado.\")\n\n        self._disponivel = False\n\n    def devolver(self):\n        if self._disponivel:\n            raise ValueError(\"O livro já está disponível.\")\n\n        self._disponivel = True\n\n    def exibir_status(self):\n        status = \"disponível\" if self._disponivel else \"emprestado\"\n        print(f\"{self.titulo} — {self.autor} — {status}\")"
    },
    {
      "type": "p",
      "text": "Uso:"
    },
    {
      "type": "code",
      "code": "livro = Livro(\"O Pequeno Príncipe\", \"Antoine de Saint-Exupéry\")\n\nlivro.exibir_status()\nlivro.emprestar()\nlivro.exibir_status()\nlivro.devolver()\nlivro.exibir_status()"
    },
    {
      "type": "h3",
      "text": "Exercício 17 — Melhorando a classe Livro"
    },
    {
      "type": "p",
      "text": "Adicione as seguintes funcionalidades:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Uma propriedade somente leitura chamada <code>status</code>, que retorna <code>\"disponível\"</code> ou <code>\"emprestado\"</code>.",
        "Um atributo interno <code>_quantidade_emprestimos</code>, iniciado em zero.",
        "A cada empréstimo bem-sucedido, aumente <code>_quantidade_emprestimos</code> em 1.",
        "Crie uma propriedade somente leitura chamada <code>quantidade_emprestimos</code>."
      ]
    },
    {
      "type": "p",
      "text": "Depois, teste:"
    },
    {
      "type": "code",
      "code": "livro = Livro(\"Capitães da Areia\", \"Jorge Amado\")\nlivro.emprestar()\nlivro.devolver()\nlivro.emprestar()\n\nprint(livro.status)\nprint(livro.quantidade_emprestimos)"
    },
    {
      "type": "p",
      "text": "Perguntas:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Por que <code>quantidade_emprestimos</code> não deveria ter setter?",
        "A quantidade de empréstimos deveria aumentar na devolução?",
        "Que regra da classe controla isso?"
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "20. Projeto prático: Carrinho de compras"
    },
    {
      "type": "p",
      "text": "Agora é sua vez de construir uma classe um pouco mais completa."
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>CarrinhoDeCompras</code>."
    },
    {
      "type": "p",
      "text": "Ela deve encapsular uma lista interna de itens."
    },
    {
      "type": "p",
      "text": "Cada item pode ser representado por um dicionário:"
    },
    {
      "type": "code",
      "code": "{\n    \"nome\": \"Caneta\",\n    \"preco\": 2.5,\n    \"quantidade\": 3\n}"
    },
    {
      "type": "p",
      "text": "Requisitos:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "A lista de itens deve ser interna: <code>_itens</code>.",
        "O carrinho deve ter um método <code>adicionar_item(nome, preco, quantidade)</code>.",
        "O preço deve ser maior que zero.",
        "A quantidade deve ser maior que zero.",
        "O carrinho deve ter uma propriedade somente leitura chamada <code>total</code>.",
        "O carrinho deve ter um método <code>exibir_itens()</code>.",
        "O carrinho deve ter um método <code>remover_item(nome)</code>.",
        "Se o item não existir, mostre ou lance um erro adequado."
      ]
    },
    {
      "type": "p",
      "text": "Exemplo de uso:"
    },
    {
      "type": "code",
      "code": "carrinho = CarrinhoDeCompras()\n\ncarrinho.adicionar_item(\"Caneta\", 2.5, 3)\ncarrinho.adicionar_item(\"Caderno\", 15.0, 2)\n\ncarrinho.exibir_itens()\nprint(carrinho.total)\n\ncarrinho.remover_item(\"Caneta\")\nprint(carrinho.total)"
    },
    {
      "type": "p",
      "text": "Perguntas:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Por que <code>_itens</code> deve ser interno?",
        "O total deve ser armazenado ou calculado?",
        "O que pode dar errado se outra parte do programa fizer <code>carrinho._itens.clear()</code>?",
        "Que métodos formam a interface pública do carrinho?"
      ]
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "21. Erros comuns ao estudar encapsulamento"
    },
    {
      "type": "h3",
      "text": "Erro 1: achar que encapsulamento é apenas esconder atributo"
    },
    {
      "type": "p",
      "text": "Encapsulamento não é só trocar <code>saldo</code> por <code>_saldo</code>."
    },
    {
      "type": "p",
      "text": "O principal é controlar o acesso e proteger regras."
    },
    {
      "type": "h3",
      "text": "Erro 2: criar getter e setter para tudo sem necessidade"
    },
    {
      "type": "p",
      "text": "Nem todo atributo precisa de getter e setter."
    },
    {
      "type": "p",
      "text": "Às vezes, um método com nome mais significativo é melhor."
    },
    {
      "type": "p",
      "text": "Compare:"
    },
    {
      "type": "code",
      "code": "conta.set_saldo(100)"
    },
    {
      "type": "p",
      "text": "com:"
    },
    {
      "type": "code",
      "code": "conta.depositar(100)"
    },
    {
      "type": "p",
      "text": "O segundo é melhor porque representa uma operação real do domínio."
    },
    {
      "type": "h3",
      "text": "Erro 3: validar fora da classe"
    },
    {
      "type": "p",
      "text": "Exemplo ruim:"
    },
    {
      "type": "code",
      "code": "if valor > 0:\n    conta.saldo += valor"
    },
    {
      "type": "p",
      "text": "A regra fica fora da classe."
    },
    {
      "type": "p",
      "text": "Exemplo melhor:"
    },
    {
      "type": "code",
      "code": "conta.depositar(valor)"
    },
    {
      "type": "p",
      "text": "A própria classe decide se o valor é válido."
    },
    {
      "type": "h3",
      "text": "Erro 4: acessar atributo interno diretamente"
    },
    {
      "type": "p",
      "text": "Evite:"
    },
    {
      "type": "code",
      "code": "conta._saldo = 5000"
    },
    {
      "type": "p",
      "text": "Prefira:"
    },
    {
      "type": "code",
      "code": "conta.depositar(5000)"
    },
    {
      "type": "p",
      "text": "Ou, quando for apenas consulta:"
    },
    {
      "type": "code",
      "code": "print(conta.saldo)"
    },
    {
      "type": "hr"
    },
    {
      "type": "h2",
      "text": "22. Atividade final — Sistema de Conta, Cliente e Banco"
    },
    {
      "type": "p",
      "text": "Nesta atividade, você vai construir um pequeno sistema usando encapsulamento."
    },
    {
      "type": "h3",
      "text": "Parte 1 — Classe Cliente"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>Cliente</code>."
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
        "<code>_cpf</code>."
      ]
    },
    {
      "type": "p",
      "text": "Regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "O CPF deve ser uma string.",
        "O CPF deve ter 11 caracteres numéricos.",
        "Crie uma propriedade somente leitura <code>cpf</code>.",
        "Crie um método <code>exibir_dados()</code>."
      ]
    },
    {
      "type": "h3",
      "text": "Parte 2 — Classe ContaBancaria"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>ContaBancaria</code>."
    },
    {
      "type": "p",
      "text": "Atributos:"
    },
    {
      "type": "list",
      "list": "ul",
      "items": [
        "<code>cliente</code>;",
        "<code>_movimentacoes</code>."
      ]
    },
    {
      "type": "p",
      "text": "Regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "A conta deve receber um objeto <code>Cliente</code>.",
        "O saldo deve ser propriedade somente leitura.",
        "Depósitos devem ser positivos.",
        "Saques devem ser positivos.",
        "Saques não podem ultrapassar o saldo.",
        "Crie método <code>exibir_extrato()</code>."
      ]
    },
    {
      "type": "h3",
      "text": "Parte 3 — Classe Banco"
    },
    {
      "type": "p",
      "text": "Crie uma classe <code>Banco</code>."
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
        "<code>_contas</code>."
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
        "<code>adicionar_conta(conta)</code>;",
        "<code>listar_contas()</code>;",
        "<code>buscar_conta_por_cpf(cpf)</code>."
      ]
    },
    {
      "type": "p",
      "text": "Regras:"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "<code>_contas</code> deve ser interno.",
        "O banco não deve aceitar duas contas com o mesmo CPF.",
        "A busca por CPF deve retornar a conta correspondente ou <code>None</code>."
      ]
    },
    {
      "type": "h3",
      "text": "Exemplo de uso esperado"
    },
    {
      "type": "code",
      "code": "cliente1 = Cliente(\"Ana\", \"12345678901\")\ncliente2 = Cliente(\"Bruno\", \"98765432100\")\n\nconta1 = ContaBancaria(cliente1)\nconta2 = ContaBancaria(cliente2)\n\nconta1.depositar(500)\nconta2.depositar(1000)\nconta2.sacar(200)\n\nbanco = Banco(\"Banco Python\")\nbanco.adicionar_conta(conta1)\nbanco.adicionar_conta(conta2)\n\nbanco.listar_contas()\n\nconta_encontrada = banco.buscar_conta_por_cpf(\"12345678901\")\nif conta_encontrada is not None:\n    conta_encontrada.exibir_extrato()"
    },
    {
      "type": "h3",
      "text": "Perguntas finais"
    },
    {
      "type": "list",
      "list": "ol",
      "items": [
        "Quais atributos ficaram encapsulados?",
        "Quais propriedades são somente leitura?",
        "Quais métodos formam a interface pública de cada classe?",
        "Que regras foram protegidas dentro das classes?",
        "O que poderia dar errado se <code>_contas</code> fosse manipulada diretamente?"
      ]
    },
    {
      "type": "hr"
    }
  ]
};
