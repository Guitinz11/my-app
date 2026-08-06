'use client'
import { useState } from "react";

export default function Cadastro() {
  const [orientacao, setOrientacao] = useState('');
return (
    <>
    <h1>Informativo de animais</h1>
    <button onClick={() => setOrientacao('1')}>Leão</button>
    <button onClick={() => setOrientacao('2')}>Macaco</button>
    <button onClick={() => setOrientacao('3')}>Repteis</button>

    {orientacao === '1' && (
      <div>
        <h2>Leão</h2>
        <p>A jaula do leão deve ser mantida a distância e pelo menos 5 metros pois o animal pode atacar.</p>
      </div>
    )}
    {orientacao === '2' && (
      <div>
        <h2>Macaco</h2>
        <p>Não açimente os macacos pois a alimentação com itens industrailizados podem prjudicar sua saude.</p>
      </div>
    )}
    {orientacao === '3' && (
      <div>
        <h2>Repteis</h2>
        <p>Não use flash ao fotografar répteis pois pode desorientá-los.</p>
      </div>
    )}
    </>
)
}