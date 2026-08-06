'use client'

import { useState } from "react"
import Botaosub from "../components/Botaosub"
import Botaosum from "../components/Botaosum"
import Botaodiv from "../components/Botaodiv"
import Botaomult from "../components/Botaomult"
import Botaotrap from "../components/Botaotrap"

export default function Calculadora() {
  const [num, setNum] = useState(0)
  const [num2, setNum2] = useState(0)
  const [num3, setNum3] = useState(0)
  const [tipoCalc, setTipoCalc] = useState('')

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-900 p-4 font-sans">
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-6">
        
        {/* Cabeçalho */}
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Calculadora
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Selecione a modalidade e insira os números
          </p>
        </div>

        {/* Seleção do Modo */}
        <div className="grid grid-cols-2 gap-2 bg-slate-900/60 p-1.5 rounded-xl border border-slate-700/50">
          <button
            onClick={() => setTipoCalc('1')}
            className={`py-2 px-4 rounded-lg font-medium text-sm transition-all duration-200 ${
              tipoCalc === '1'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Matemático
          </button>
          <button
            onClick={() => setTipoCalc('2')}
            className={`py-2 px-4 rounded-lg font-medium text-sm transition-all duration-200 ${
              tipoCalc === '2'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            Área (Trapézio)
          </button>
        </div>

        {/* Inputs de Entrada */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Número 1 {tipoCalc === '2' && '(Base Maior)'}
            </label>
            <input
              type="number"
              placeholder="0"
              onChange={(e) => setNum(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Número 2 {tipoCalc === '2' && '(Base Menor)'}
            </label>
            <input
              type="number"
              placeholder="0"
              onChange={(e) => setNum2(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            />
          </div>

          {tipoCalc === '2' && (
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Número 3 (Altura)
              </label>
              <input
                type="number"
                placeholder="0"
                onChange={(e) => setNum3(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              />
            </div>
          )}
        </div>

        {/* Área de Resultados / Ações */}
        <div className="pt-2 border-t border-slate-700/50">
          {!tipoCalc ? (
            <p className="text-center text-sm text-slate-500 py-4">
              Escolha uma modalidade acima para começar
            </p>
          ) : tipoCalc === '1' ? (
            <div className="grid grid-cols-2 gap-3">
              <Botaosum num={num} num2={num2} />
              <Botaosub num={num} num2={num2} />
              <Botaodiv num={num} num2={num2} />
              <Botaomult num={num} num2={num2} />
            </div>
          ) : (
            <div className="flex justify-center">
              <Botaotrap num={num} num2={num2} num3={num3} />
            </div>
          )}
        </div>

      </div>
    </main>
  )
}