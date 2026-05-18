/**
 * Propósito: Fornecer um repositório estático de perguntas locais em português para validar toda a lógica de progressão, pontuação e interface do utilizador de forma controlada antes de efetuar pedidos à API externa.
 * Produz/Devolve: Um array de objetos estruturados, onde cada objeto representa uma pergunta individual que possui um ID estável, um enunciado, a resposta correta e uma lista de respostas incorretas.
 */
export const localQuestions = [
    {
        id: "local-1",
        question: "Qual destes é um hook do React?",
        correctAnswer: "useState",
        incorrectAnswers: ["setHTML", "createStyle", "onRender"],
    },
    {
        id: "local-2",
        question: "O que acontece quando o state muda?",
        correctAnswer: "O componente pode voltar a renderizar",
        incorrectAnswers: [
            "O browser fecha",
            "O ficheiro JSX é apagado",
            "O npm instala pacotes automaticamente",
        ],
    },
    {
        id: "local-3",
        question: "Para que servem props?",
        correctAnswer: "Para passar dados de pai para filho",
        incorrectAnswers: [
            "Para criar pastas",
            "Para substituir o CSS",
            "Para ligar diretamente à base de dados",
        ],
    },
];