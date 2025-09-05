const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você acaba de encontrar um novo aplicativo de realidade aumentada. Qual é sua reação inicial?",
        alternativas: [
            {
                texto: "Parece muito interessante, quero aprender a usar!",
                afirmacao: "Você ficou curioso e decidiu explorar todas as possibilidades da tecnologia."
            },
            {
                texto: "Isso parece ser uma distração, não vejo muita utilidade.",
                afirmacao: "Você ficou cético, achando que é só mais uma moda passageira."
            }
        ]
    },
    {
        enunciado: "Durante uma aula de matemática, o professor pede que você use uma ferramenta digital para ajudar a resolver um problema complexo. O que você faz?",
        alternativas: [
            {
                texto: "Eu aceito a sugestão do professor e uso o aplicativo para facilitar o cálculo.",
                afirmacao: "Você se sentiu mais confiante ao usar a tecnologia para resolver questões difíceis."
            },
            {
                texto: "Eu prefiro resolver sozinho sem a ajuda de tecnologias, acho que aprendo melhor assim.",
                afirmacao: "Você acredita que a prática tradicional é a melhor maneira de aprender."
            }
        ]
    },
    {
        enunciado: "Depois de uma discussão em grupo sobre o uso de IA na educação, qual é sua posição sobre o impacto da tecnologia no futuro?",
        alternativas: [
            {
                texto: "A IA vai revolucionar o ensino, tornando-o mais acessível e eficiente para todos.",
                afirmacao: "Você acredita que a tecnologia tem o poder de transformar positivamente a educação."
            },
            {
                texto: "Eu me preocupo com a perda do contato humano e da aprendizagem prática, acho que deve haver equilíbrio.",
                afirmacao: "Você acha que, embora a IA tenha vantagens, a educação tradicional ainda é essencial."
            }
        ]
    },
    {
        enunciado: "Durante uma atividade de arte na escola, você tem a opção de criar uma obra utilizando uma IA que gera pinturas. O que você faz?",
        alternativas: [
            {
                texto: "Eu crio uma pintura com a IA e a uso como inspiração para minha própria obra.",
                afirmacao: "Você usou a tecnologia como uma ferramenta criativa para complementar seu trabalho."
            },
            {
                texto: "Prefiro criar minha pintura à mão, pois sinto que o toque humano faz toda a diferença.",
                afirmacao: "Você acredita que a arte feita à mão tem um valor único que a tecnologia não pode replicar."
            }
        ]
    },
    {
        enunciado: "Você e seus colegas estão preparando um projeto de ciências. Um deles decide usar uma IA para criar todo o conteúdo. Como você reage?",
        alternativas: [
            {
                texto: "Isso pode facilitar o trabalho, mas eu também faria uma revisão para garantir que tudo está correto.",
                afirmacao: "Você entende o valor da IA, mas acredita que o toque humano é fundamental para um trabalho completo."
            },
            {
                texto: "Eu acho que devemos fazer tudo nós mesmos, sem depender de IA para que o trabalho tenha mais autenticidade.",
                afirmacao: "Você valoriza o esforço humano e prefere não usar tecnologias que façam o trabalho por você."
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "No futuro...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
