'use client"'

interface BotaoProps {
    num: number;
    num2: number;
   
}

export default function Botao({ num, num2,}: BotaoProps) {
    function multiplicacao(num: number, num2: number) {
        const resultado = num * num2;
        alert("Resultado da multiplicação: " + resultado);
    }
    return (
        <button onClick={() => multiplicacao(num, num2)}>
            Multiplicação
        </button>
    );
}