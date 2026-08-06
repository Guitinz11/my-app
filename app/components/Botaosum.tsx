'use client'

interface BotaoProps {
    num: number;
    num2: number;
   
}

export default function Botao({ num, num2,}: BotaoProps) {
    function Soma(num: number, num2: number) {
        const resultado = num + num2;
        alert("Resultado da divisao: " + resultado);
    }
    return (
        <button onClick={() => Soma(num, num2)}>
            Soma  
        </button>
    );
}   