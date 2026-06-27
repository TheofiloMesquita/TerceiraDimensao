import React from 'react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Cabeçalho */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold text-blue-900">Terceira Dimensão ✈️</h1>
            <p className="text-gray-500 mt-2">O seu próximo destino começa aqui.</p>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Área do Cliente
          </button>
        </header>

        {/* Área Principal - Lista de Voos */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-semibold mb-6">Voos Disponíveis</h2>
          
          <div className="text-center py-10 text-gray-400">
            <p>Nenhum voo cadastrado ainda.</p>
            <p className="text-sm mt-2">Nossa integração com o banco de dados está a caminho!</p>
          </div>
        </div>

      </div>
    </main>
  );
}