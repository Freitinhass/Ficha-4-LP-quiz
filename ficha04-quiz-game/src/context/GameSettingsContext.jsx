import { createContext, useState, useMemo } from "react";

/**
 * Propósito: Criar e exportar o objeto de contexto oficial do React para armazenar e disponibilizar as definições globais da aplicação (como tema) a qualquer componente da árvore.
 * Produz/Devolve: Um objeto de Contexto que possui os componentes Provider e Consumer necessários.
 */
export const GameSettingsContext = createContext(null);

/**
 * Propósito: Gerir o estado global do tema (claro ou escuro) e envolver a aplicação injetando os valores via Context Provider, otimizando renders com useMemo.
 * Produz/Devolve: Um componente de envolvimento (Wrapper) JSX que disponibiliza o estado do tema e a sua função de alteração aos componentes filhos.
 * @param {object} props - Propriedades do componente.
 * @param {React.ReactNode} props.children - Os componentes filhos que vão consumir as definições globais.
 * @returns {JSX.Element} O Provedor de contexto estruturado a envolver a árvore de elementos filhos.
 */
export function GameSettingsProvider({ children }) {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    };

    const contextValue = useMemo(() => ({
        theme,
        toggleTheme
    }), [theme]);

    return (
        <GameSettingsContext.Provider value={contextValue}>
            {children}
        </GameSettingsContext.Provider>
    );
}