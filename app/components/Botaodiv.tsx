'use client'

interface BotaoProps {
    num: number;
    num2: number;
   
}

export default function Botao({ num, num2,}: BotaoProps) {
    function divisao(num: number, num2: number) {
        const resultado = num / num2;
        alert("Resultado da divisao: " + resultado);
    }
    return (
        <button onClick={() => divisao(num, num2)}>
            Divisão
        </button>
    );
}   