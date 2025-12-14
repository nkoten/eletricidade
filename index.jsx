

// index.jsx
import React from "react";
import { createRoot } from "react-dom/client";

// TabelaComponentesAtomicos.jsx

const componentesAtomicos = [
  {
    nome: 'Próton',
    tipo: 'Bárion (Matéria)',
    carga: '+1e (Positiva)',
    massa: 'Pesado (~1 u.m.a)',
    localizacao: 'Núcleo Atômico',
    descricao: 'Determina a identidade do elemento químico (Número Atômico Z).',
  },
  {
    nome: 'Nêutron',
    tipo: 'Bárion (Matéria)',
    carga: '0 (Neutra)',
    massa: 'Pesado (~1 u.m.a)',
    localizacao: 'Núcleo Atômico',
    descricao: 'Contribui para a massa do átomo e para a estabilidade nuclear (Isótopos).',
  },
  {
    nome: 'Elétron',
    tipo: 'Lépton (Matéria)',
    carga: '-1e (Negativa)',
    massa: 'Leve (~1/1836 u.m.a)',
    localizacao: 'Eletrosfera (Orbitais)',
    descricao: 'Responsável pelas ligações químicas e reações (Comportamento químico).',
  },
  {
    nome: 'Pósitron',
    tipo: 'Lépton (Antimatéria)',
    carga: '+1e (Positiva)',
    massa: 'Leve (~1/1836 u.m.a)',
    localizacao: 'Antimatéria (Decaimento Beta+)',
    descricao: 'Antipartícula do elétron. Aniquila-se ao encontrar um elétron, gerando energia.',
  },
];

const TabelaComponentesAtomicos = () => {
  return (
    <div className="p-4 md:p-8 bg-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Componentes Atômicos e Antimatéria</h1>
        
        <div className="space-y-4">
          {componentesAtomicos.map((componente) => (
            <div
              key={componente.nome}
              className={`p-5 rounded-lg shadow-lg transform transition duration-300 hover:shadow-xl 
                ${componente.tipo.includes('Antimatéria') ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800'}`
              }
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-semibold">{componente.nome}</h2>
                  <p className={`text-sm mt-1 ${componente.tipo.includes('Antimatéria') ? 'text-indigo-200' : 'text-gray-500'}`}>
                    {componente.tipo}
                  </p>
                </div>
                <span className={`text-3xl font-bold ${componente.carga.includes('+') ? 'text-green-400' : componente.carga.includes('-') ? 'text-red-400' : 'text-gray-400'}`}>
                  {componente.carga}
                </span>
              </div>
              
              <div className="mt-4 border-t pt-4">
                <p className="text-sm">
                  <strong className="font-medium">Massa:</strong> {componente.massa}
                </p>
                <p className="text-sm">
                  <strong className="font-medium">Localização:</strong> {componente.localizacao}
                </p>
                <p className="mt-3 text-base">
                  {componente.descricao}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

function App() {
  return( <>
    <TabelaComponentesAtomicos />
  </> );
}

const appRoot = document.querySelector( "#app_root" );
if( appRoot ) {
  createRoot( appRoot ).render( <App /> );
} else {
  console.error( "appRoot not found" );
}

