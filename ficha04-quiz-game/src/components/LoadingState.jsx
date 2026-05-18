/**
 * Propósito: Fornecer um feedback visual imediato ao utilizador enquanto a aplicação realiza chamadas assíncronas à rede para obter ou traduzir as perguntas do jogo.
 * Produz/Devolve: Um cartão simples com uma mensagem informativa clara de carregamento.
 * @returns {JSX.Element} O elemento JSX contendo o ecrã visual de loading do quiz.
 */
export default function LoadingState() {
    return (
        <section className="quiz-card" style={{ textAlign: "center" }}>
            <h2>A carregar...</h2>
            <p className="muted">Estamos a preparar as tuas perguntas da API. Por favor, aguarda um momento.</p>
        </section>
    );
}