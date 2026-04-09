import { useState } from "react";

function Dropdown({
    options = [], // Garantido o plural para evitar erro de undefined
    value,
    onChange,
    placeholder = 'Selecione uma opção',
    className = '',
}) {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (option) => {
        onChange(option.value);
        setIsOpen(false);
    };

    // Busca a opção selecionada para mostrar o label correto
    const selectedOption = options.find((option) => option.value === value);

    return (
        <div className={`relative ${className}`}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-brand-green-light focus:border-transparent transition-colors duration-200 flex items-center justify-between"
            >
                {/* Lógica do Placeholder: Se não achar a opção, mostra o placeholder enviado por prop */}
                <span className={!selectedOption ? "text-gray-400" : "text-gray-700"}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                
                <svg
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isOpen && (
                <>
                    {/* Overlay para fechar ao clicar fora, mantendo o Z-index correto */}
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    ></div>

                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-20">
                        {options.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => handleSelect(option)}
                                className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors duration-200 first:rounded-t-lg last:rounded-b-lg ${
                                    value === option.value
                                        ? 'bg-brand-green-lime text-brand-graphite font-medium'
                                        : 'text-gray-700'
                                }`}
                            >
                                {option.label}
                            </button>
                        ))}
                        
                        {/* Caso a lista de opções chegue vazia por erro de prop */}
                        {options.length === 0 && (
                            <div className="px-4 py-2 text-sm text-gray-400">Nenhuma opção</div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}

export default Dropdown;