'use client'
import { useState } from "react";

export default function Cadastro() {
  const [orientacao, setOrientacao] = useState('');
return (
    <>
    <h1>Informativo de Materias</h1>
    <button onClick={() => setOrientacao('1')}>Carriola</button>
    <button onClick={() => setOrientacao('2')}>pá</button>
    <button onClick={() => setOrientacao('3')}>Desempenadeira</button>

    {orientacao === '1' && (
      <div>
        <h2>Carriola</h2>
        <p>Veículo de uma roda acionado por força humana, essencial na obra para transportar cargas pesadas como concreto, tijolos e entulho.</p>
      </div>
    )}
    {orientacao === '2' && (
      <div>
        <h2>pá</h2>
        <p>Ferramenta manual com lâmina de metal usada para cavar, juntar, carregar e transportar materiais a granel como terra, areia e brita.</p>
      </div>
    )}
    {orientacao === '3' && (
      <div>
        <h2>Desempenadeira</h2>
        <p>Ferramenta de pedreiro usada para nivelar, alisar e aplicar superfícies como argamassa, gesso ou concreto.</p>
      </div>
    )}
    </>
)
}