/**
 * Propósito: Apresentar o painel inicial e o formulário de boas-vindas do jogo onde o jogador define o seu nome de utilizador e a dificuldade pretendida.
 * Produz/Devolve: O formulário controlado com validação em tempo real e o botão de arranque da partida.
 * @param {object} props - Propriedades enviadas pelo componente pai para sincronizar o formulário.
 * @param {string} props.playerName - O valor de texto atual do nome do jogador.
 * @param {(val: string) => void} props.onPlayerNameChange - Callback invocado a cada alteração feita no input do nome.
 * @param {string} props.difficulty - A dificuldade selecionada atualmente no menu select.
 * @param {(val: string) => void} props.onDifficultyChange - Callback encarregue de transmitir a alteração do select para o componente pai.
 * @param {boolean} props.canStartGame - Booleano derivado que dita se o botão de início deve ou não estar ativo.
 * @param {() => void} props.onStartGame - Callback acionado para mudar o estado do jogo e iniciar o quiz.
 * @returns {JSX.Element} O ecrã estruturado de parametrização e boas-vindas iniciais do jogo.
 */
export default function StartScreen({
    playerName,
    onPlayerNameChange,
    difficulty,
    onDifficultyChange,
    canStartGame,
    onStartGame
}) {
    return (
        <section className="quiz-card">
            <h2>Preparar jogo</h2>

            <label className="form-row">
                Nome do jogador
                <input
                    type="text"
                    value={playerName}
                    onChange={(e) => onPlayerNameChange(e.target.value)}
                    placeholder="Ex.: Ana"
                />
            </label>

            <label className="form-row">
                Dificuldade
                <select value={difficulty} onChange={(e) => onDifficultyChange(e.target.value)}>
                    <option value="easy">Fácil</option>
                    <option value="medium">Média</option>
                    <option value="hard">Difícil</option>
                </select>
            </label>

            {!canStartGame && (
                <p className="error-text">Escreve pelo menos 2 caracteres no nome.</p>
            )}

            <div className="button-row">
                <button
                    type="button"
                    className="button-primary"
                    onClick={onStartGame}
                    disabled={!canStartGame}
                >
                    Começar jogo
                </button>
            </div>
        </section>
    );
}