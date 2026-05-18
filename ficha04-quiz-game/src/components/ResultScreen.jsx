/**
 * Propósito: Apresentar o ecrã de balanço final resumido assim que todas as perguntas tenham sido percorridas pelo utilizador na sessão de jogo.
 * Produz/Devolve: Um sumário com o nome do utilizador, a sua estatística exata de acertos, pontuação final obtida e o botão de reinicialização.
 * @param {object} props - Dados e callbacks finais recebidos para exibição no relatório.
 * @param {string} props.playerName - O nome limpo do jogador para exibição na mensagem de fecho.
 * @param {object} props.stats - Objeto contendo os dados derivados calculados (total, corretas, percentagem e score obtido).
 * @param {() => void} props.onReset - Callback encarregue de reiniciar todos os estados e voltar ao início.
 * @returns {JSX.Element} O ecrã de relatório final e encerramento de sessão de jogo.
 */
export default function ResultScreen({ playerName, stats, onReset }) {
    return (
        <section className="quiz-card" style={{ textAlign: "center" }}>
            <h2>Fim do jogo</h2>
            <p>Parabéns, <strong>{playerName}</strong>! Completaste o quiz.</p>
            
            <div style={{ margin: "24px 0", fontSize: "1.1rem", lineHeight: "1.6" }}>
                <p>Respostas Certas: <strong>{stats.correct}</strong> de {stats.total}</p>
                <p>Percentagem de Acerto: <strong>{stats.percentage}%</strong></p>
                <p style={{ fontSize: "1.4rem", color: "#2563eb", fontWeight: "bold" }}>
                    Pontuação Final: {stats.score} pontos
                </p>
            </div>

            <div className="button-row">
                <button type="button" className="button-primary" onClick={onReset}>
                    Voltar ao início / Novo Jogo
                </button>
            </div>
        </section>
    );
}