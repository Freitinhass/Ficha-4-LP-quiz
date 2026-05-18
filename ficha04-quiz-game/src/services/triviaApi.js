/**
 * Propósito: Efetuar um pedido HTTP assíncrono à API Open Trivia DB para obter um conjunto de perguntas com base na dificuldade escolhida e remapear os dados recebidos para o formato esperado pela aplicação.
 * Produz/Devolve: Uma Promise que resolve para um array de objetos de perguntas normalizados (com id, question, correctAnswer e incorrectAnswers), ou lança um erro caso a resposta da rede falhe.
 * @param {string} difficulty - A dificuldade selecionada pelo utilizador ("easy", "medium" ou "hard").
 * @returns {Promise<Array<{id: string, question: string, correctAnswer: string, incorrectAnswers: string[]}>>} Uma promessa que resolve para a lista de perguntas formatadas.
 */
export async function fetchQuestions(difficulty) {
    const amount = 5;
    const url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple`;

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error("Falha ao carregar as perguntas da API externa.");
    }

    const data = await response.json();
    
    if (data.response_code !== 0) {
        throw new Error("Erro nos dados devolvidos pela API de Trivia.");
    }

    return data.results.map((raw, index) => ({
        id: `api-${index}`,
        question: decodeHtmlEntities(raw.question),
        correctAnswer: decodeHtmlEntities(raw.correct_answer),
        incorrectAnswers: raw.incorrect_answers.map(decodeHtmlEntities)
    }));
}

/**
 * Propósito: Descodificar caracteres ou entidades HTML (como &quot; ou &#039;) que vêm no texto da API Open Trivia DB para texto normal legível pelo utilizador.
 * Produz/Devolve: Uma string com os caracteres HTML especiais convertidos para caracteres de texto normal.
 * @param {string} text - O texto original vindo da API com potenciais entidades HTML.
 * @returns {string} O texto devidamente descodificado e limpo.
 */
function decodeHtmlEntities(text) {
    const parser = new DOMParser();
    const decoded = parser.parseFromString(text, "text/html");
    return decoded.body.textContent || text;
}