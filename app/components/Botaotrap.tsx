'use client'

interface BotaoProps {
    num: number;
    num2: number;
    num3: number;
}

export default function Botaotrap({ num, num2, num3 }: BotaoProps) {
    function Trapezio(num: number, num2: number, num3: number) {
        const resultado = ((num + num2) * num3) / 2
        alert("Resultado da trapezio: " + resultado)
    }
    return (
        <button onClick={() => Trapezio(num, num2, num3)}>
            Trapezio 
        </button>
    );
}   