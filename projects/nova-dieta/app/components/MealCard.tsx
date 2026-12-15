import React from 'react';
import { Meal } from '../utils/dietData';

interface MealCardProps {
  meal: Meal;
  onNotificationToggle?: (mealId: string, enabled: boolean) => void;
  notificationEnabled?: boolean;
  onDetailClick?: () => void;
}

const MealCard: React.FC<MealCardProps> = ({ 
  meal, 
  onNotificationToggle, 
  notificationEnabled = false,
  onDetailClick
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-4 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Header da refeição */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{meal.emoji}</span>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{meal.title}</h3>
            <p className="text-sm text-gray-500">{meal.time}</p>
          </div>
        </div>
        
        {/* Toggle de notificação */}
        {onNotificationToggle && (
          <button
            onClick={() => onNotificationToggle(meal.id, !notificationEnabled)}
            className={`p-2 rounded-full transition-colors duration-200 ${
              notificationEnabled 
                ? 'bg-green-100 text-green-600 hover:bg-green-200' 
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
            }`}
            title={notificationEnabled ? 'Notificação ativada' : 'Notificação desativada'}
          >
            <svg 
              className="w-5 h-5" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
          </button>
        )}
      </div>

      {/* Lista de alimentos */}
      <div className="space-y-2 mb-4">
        {meal.foods.map((food, index) => (
          <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg">
            <span className="text-gray-700 text-sm">{food.name}</span>
            {food.protein > 0 && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                {food.protein}g proteína
              </span>
            )}
          </div>
        ))}
      </div>

      {onDetailClick && (
        <button type="button" onClick={onDetailClick} className="mt-4 w-full rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100">
          Ver detalhes da refeição
        </button>
      )}

      {/* Total de proteína */}
      <div className="border-t pt-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-medium">Total de Proteína:</span>
          <span className="text-xl font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
            {meal.totalProtein}g
          </span>
        </div>
      </div>
    </div>
  );
};

export default MealCard;

