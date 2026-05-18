/**
 * Propósito: Realizar uma chamada assíncrona à API MyMemory para traduzir uma string individual de inglês para português.
 * Produz/Devolve: Uma Promise que resolve para a string contendo o texto traduzido ou devolve o texto original em inglês como fallback caso ocorra algum erro na comunicação.
 * @param {string} text - O texto em inglês a ser submetido para tradução.
 * @param {AbortSignal} [signal] - Sinalizador opcional para cancelar o pedido HTTP caso o utilizador reinicie o jogo.
 * @returns {Promise<string>} O texto traduzido ou a string original em inglês de salvaguarda.
 */
export async function translateText(text, signal) {
    try {
        const langPair = "en|pt";
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;
        
        const response = await fetch(url, { signal });
        if (!response.ok) return text;

        const data = await response.json();
        if (data && data.responseData && data.responseData.translatedText) {
            return data.responseData.translatedText;
        }
        return text;
    } catch {
        return text;
    }
}

/**
 * Propósito: Traduzir sequencialmente o enunciado e todas as opções de resposta de um objeto de pergunta estruturado.
 * Produz/Devolve: Uma Promise que resolve para um novo objeto de pergunta com os campos textuais convertidos para português.
 * @param {object} question - O objeto de dados normalizado da pergunta original em inglês.
 * @param {AbortSignal} [signal] - Sinalizador para gerir o cancelamento de pedidos de rede em paralelo.
 * @returns {Promise<object>} Um novo objeto de pergunta com propriedades traduzidas ou intactas (fallback).
 */
export async function translateQuestion(question, signal) {
    const translatedQuestionText = await translateText(question.question, signal);
    const translatedCorrect = await translateText(question.correctAnswer, signal);
    
    const translatedIncorrect = await Promise.all(
        question.incorrectAnswers.map((ans) => translateText(ans, signal))
    );

    return {
        ...question,
        question: translatedQuestionText,
        correctAnswer: translatedCorrect,
        incorrectAnswers: translatedIncorrect,
    };
}

/**
 * Propósito: Iterar e coordenar a tradução assíncrona em bloco de um array inteiro de perguntas recolhidas da API de Trivia.
 * Produz/Devolve: Uma Promise que resolve para um novo array de perguntas contendo todas as perguntas convertidas para português.
 * @param {object[]} questions - O array contendo a totalidade das perguntas originais em inglês obtidas.
 * @param {AbortSignal} [signal] - Sinalizador de cancelamento propagado ao longo do ciclo de requisições.
 * @returns {Promise<object[]>} Uma promessa que resolve para o novo array de perguntas traduzidas.
 */
export async function translateQuestionsList(questions, signal) {
    const promises = questions.map((q) => translateQuestion(q, signal));
    return Promise.all(promises);
}