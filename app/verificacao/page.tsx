'use client'

import { useState } from "react";

export default function Cadastro() {
  const [tipoCalc, setTipoCalc] = useState<'1' | '2'>('1');

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-md p-6 border border-slate-100">
        
        {/* Seleção do Tipo de Pessoa */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg mb-6">
          <button
            type="button"
            onClick={() => setTipoCalc('1')}
            className={`py-2 px-4 rounded-md font-medium text-sm transition-all duration-200 ${
              tipoCalc === '1'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Pessoa Jurídica
          </button>
          <button
            type="button"
            onClick={() => setTipoCalc('2')}
            className={`py-2 px-4 rounded-md font-medium text-sm transition-all duration-200 ${
              tipoCalc === '2'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Pessoa Física
          </button>
        </div>

        {/* Formuário Pessoa Jurídica */}
        {tipoCalc === '1' ? (
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <h1 className="text-xl font-semibold text-slate-800 mb-4">
              Cadastro Pessoa Jurídica
            </h1>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">CNPJ</label>
              <input
                type="text"
                placeholder="00.000.000/0000-00"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Razão Social</label>
              <input
                type="text"
                placeholder="Razão Social da empresa"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Nome Fantasia</label>
              <input
                type="text"
                placeholder="Nome Fantasia"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-600">Telefone</label>
                <input
                  type="tel"
                  placeholder="(00) 00000-0000"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-600">Data de Abertura</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Endereço</label>
              <input
                type="text"
                placeholder="Rua, número, bairro..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors duration-200"
            >
              Cadastrar PJ
            </button>
          </form>
        ) : (
          /* Formulário Pessoa Física */
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <h1 className="text-xl font-semibold text-slate-800 mb-4">
              Cadastro Pessoa Física
            </h1>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">CPF</label>
              <input
                type="text"
                placeholder="000.000.000-00"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Nome Completo</label>
              <input
                type="text"
                placeholder="Seu nome completo"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Data de Nascimento</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Nome do Pai</label>
              <input
                type="text"
                placeholder="Nome do pai (opcional)"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Nome da Mãe</label>
              <input
                type="text"
                placeholder="Nome da mãe"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg text-sm transition-colors duration-200"
            >
              Cadastrar PF
            </button>
          </form>
        )}
      </div>
    </div>
  );
}