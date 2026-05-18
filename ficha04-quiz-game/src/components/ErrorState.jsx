/**
 * Propósito: Exibir falhas na comunicação com a API externa de forma amigável, fornecendo opções de contingência imediatas para o utilizador continuar a jogar offline.
 * Produz/Devolve: Um painel visual de erro contendo a descrição da falha detetada e botões de ação para tentar novamente ou carregar dados locais.
 * @param {object} props - Propriedades com informações sobre o erro capturado e funções de callback de recuperação.
 * @param {string} props.message - A mensagem descritiva da exceção capturada no bloco catch.
 * @param {() => void} props.onUseLocalQuestions - Callback de contingência para forçar o arranque do jogo com perguntas locais offline.
 * @param {() => void} props.onReset - Callback para redefinir o estado da app e reencaminhar o utilizador para o ecrã inicial.
 * @returns {JSX.Element} O painel de controlo visual e resolução de erros do quiz.
 */
export default function ErrorState({ message, onUseLocalQuestions, onReset }) {
    return (
        <section className="quiz-card">
            <h2 className="error-text">Ocorreu um problema</h2>
            <p>{message}</p>
            <div className="button-row">
                <button type="button" className="button-primary" onClick={onUseLocalQuestions}>
                    Jogar com perguntas locais (Offline)
                </button>
                <button type="button" className="button-secondary" onClick={onReset}>
                    Voltar ao início
                </button>
            </div>
        </section>
    );
}