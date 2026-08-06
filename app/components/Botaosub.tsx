'use client'

interface BotaoProps {
    num: number;
    num2: number;
   
}

export default function Botao({ num, num2,}: BotaoProps) {
    function menos(num: number, num2: number) {
        const resultado = num - num2;
        alert("Resultado da subtração: " + resultado);
    }
    return (
        <button onClick={() => menos(num, num2)}>
            Subtração
        </button>
    );
}