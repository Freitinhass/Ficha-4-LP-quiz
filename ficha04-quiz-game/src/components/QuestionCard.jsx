import { useMemo } from "react";
import TimerBar from "./TimerBar";

/**
 * Propósito: Renderizar e formatar individualmente o cartão da pergunta ativa na rodada, gerindo o baralhamento fixo das opções e integrando o temporizador.
 * Produz/Devolve: A estrutura da pergunta com o seu índice numérico, o componente da barra de tempo e a grelha com as opções de escolha múltipla.
 * @param {object} props - Propriedades associadas aos dados e ao estado da pergunta em exibição.
 * @param {object} props.question - O objeto normalizado que armazena os dados da pergunta ativa.
 * @param {number} props.questionNumber - O número ordinal correspondente à pergunta atual no progresso.
 * @param {number} props.totalQuestions - A quantidade total de perguntas que compõem a partida ativa.
 * @param {number} props.timeLeft - Os segundos em falta na ronda para desativação das respostas caso chegue a zero.
 * @param {number} props.timeLimit - O limite estipulado de tempo inicial da pergunta.
 * @param {(answer: string) => void} props.onAnswer - Callback ativado quando o utilizador clica numa das opções para submeter a escolha.
 * @returns {JSX.Element} O cartão completo da pergunta ativa com as opções estruturadas.
 */
export default function QuestionCard({
    question,
    questionNumber,
    totalQuestions,
    timeLeft,
    timeLimit,
    onAnswer
}) {
    const shuffledAnswers = useMemo(() => {
        const list = [...question.incorrectAnswers, question.correctAnswer];
        for (let i = list.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [list[i], list[j]] = [list[j], list[i]];
        }
        return list;
    }, [question]);

    const isTimeOut = timeLeft === 0;

    return (
        <section className="quiz-card">
            <p>
                Pergunta {questionNumber} de {totalQuestions}
            </p>
            <h2>{question.question}</h2>

            <TimerBar timeLeft={timeLeft} timeLimit={timeLimit} />

            {isTimeOut && (
                <p className="error-text" style={{ fontWeight: "bold", marginTop: "12px" }}>
                    Tempo esgotado! Não podes responder a esta pergunta.
                </p>
            )}

            <div className="answer-grid">
                {shuffledAnswers.map((answer, index) => (
                    <button
                        key={`${question.id}-ans-${index}`}
                        className="answer-button"
                        type="button"
                        onClick={() => onAnswer(answer)}
                        disabled={isTimeOut}
                    >
                        {answer}
                    </button>
                ))}
            </div>

            {isTimeOut && (
                <div className="button-row" style={{ marginTop: "18px" }}>
                    <button
                        type="button"
                        className="button-secondary"
                        onClick={() => onAnswer("")}
                    >
                        Avançar (Sem responder)
                    </button>
                </div>
            )}
        </section>
    );
}