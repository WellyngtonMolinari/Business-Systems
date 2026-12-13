import React from 'react';
import { totalDailyProtein } from '../utils/dietData';

interface DietSummaryProps {
  className?: string;
}

const DietSummary: React.FC<DietSummaryProps> = ({ className = '' }) => {
  const proteinGoalMin = 170;
  const proteinGoalMax = 200;
  const progressPercentage = Math.min((totalDailyProtein / proteinGoalMax) * 100, 100);

  return (
    <div className={`bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white shadow-lg ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Resumo Diário</h2>
        <span className="text-2xl">📊</span>
      </div>
      
      <div className="space-y-4">
        {/* Total de proteína */}
        <div className="text-center">
          <div className="text-3xl font-bold mb-1">{totalDailyProtein}g</div>
          <div className="text-blue-100 text-sm">Proteína Total</div>
        </div>

        {/* Barra de progresso */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-blue-100">
            <span>Meta: {proteinGoalMin}-{proteinGoalMax}g</span>
            <span>{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-blue-400 bg-opacity-30 rounded-full h-3">
            <div 
              className="bg-white h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Status */}
        <div className="text-center">
          {totalDailyProtein >= proteinGoalMin && totalDailyProtein <= proteinGoalMax ? (
            <div className="flex items-center justify-center space-x-2">
              <span className="text-green-300">✅</span>
              <span className="text-sm">Meta atingida!</span>
            </div>
          ) : totalDailyProtein < proteinGoalMin ? (
            <div className="flex items-center justify-center space-x-2">
              <span className="text-yellow-300">⚠️</span>
              <span className="text-sm">Faltam {proteinGoalMin - totalDailyProtein}g para a meta mínima</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <span className="text-orange-300">📈</span>
              <span className="text-sm">Acima da meta máxima</span>
            </div>
          )}
        </div>

        {/* Informações adicionais */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-blue-400 border-opacity-30">
          <div className="text-center">
            <div className="text-lg font-semibold">6</div>
            <div className="text-xs text-blue-100">Refeições</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold">15h30</div>
            <div className="text-xs text-blue-100">Período Total</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietSummary;