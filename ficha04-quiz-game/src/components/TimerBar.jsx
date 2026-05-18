/**
 * Propósito: Mostrar graficamente a contagem decrescente do tempo limite atribuído para responder à questão em exibição.
 * Produz/Devolve: Uma barra horizontal colorida cuja largura encolhe gradualmente de forma proporcional ao tempo restante do estado.
 * @param {object} props - Propriedades de controlo e renderização visual do tempo.
 * @param {number} props.timeLeft - O número de segundos que restam na contagem do temporizador.
 * @param {number} props.timeLimit - O limite total estipulado de segundos originalmente concedidos para a pergunta.
 * @returns {JSX.Element} A barra visual dinâmica de preenchimento e contagem do temporizador.
 */
export default function TimerBar({ timeLeft, timeLimit }) {
    const percentage = (timeLeft / timeLimit) * 100;

    return (
        <div className="timer">
            <p className="muted">Tempo restante: {timeLeft}s</p>
            <div className="timer-bar">
                <div 
                    className="timer-bar__fill" 
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}