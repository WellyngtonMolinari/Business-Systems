import React from 'react';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className={`bg-white shadow-sm border-b border-gray-100 ${className}`}>
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-green-400 to-blue-500 p-3 rounded-xl">
              <span className="text-2xl">🥗</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Minha Dieta</h1>
              <p className="text-sm text-gray-500 capitalize">{currentDate}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Indicador de status */}
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Ativo</span>
            </div>
            
            {/* Menu de configurações */}
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Barra de navegação/filtros */}
        <div className="mt-6 flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-50 rounded-lg p-1">
            <button className="px-3 py-1 text-sm font-medium text-white bg-blue-500 rounded-md transition-colors duration-200">
              Hoje
            </button>
            <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors duration-200">
              Semana
            </button>
            <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors duration-200">
              Histórico
            </button>
          </div>
          
          <div className="flex-1"></div>
          
          {/* Botão de notificações */}
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors duration-200">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
            <span className="text-sm font-medium">Notificações</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;