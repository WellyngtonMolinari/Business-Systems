import React, { useEffect, useState } from 'react';
import { Meal } from '../utils/dietData';

interface MealCardProps {
  meal: Meal;
  onNotificationToggle?: (mealId: string, enabled: boolean) => void;
  notificationEnabled?: boolean;
  index?: number;
}

const MealCard: React.FC<MealCardProps> = ({ 
  meal, 
  onNotificationToggle, 
  notificationEnabled = false,
  index = 0
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // Animação de entrada escalonada
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, index * 150);

    return () => clearTimeout(timer);
  }, [index]);

  // Verificar se a refeição já passou
  useEffect(() => {
    const checkMealTime = () => {
      const now = new Date();
      const [hours, minutes] = meal.time.split(':').map(Number);
      const mealTime = new Date();
      mealTime.setHours(hours, minutes, 0, 0);
      
      setIsCompleted(now > mealTime);
    };

    checkMealTime();
    const interval = setInterval(checkMealTime, 60000); // Verificar a cada minuto

    return () => clearInterval(interval);
  }, [meal.time]);

  const handleCardClick = () => {
    // Animação de "check" quando clicado
    if (!isCompleted) {
      setIsCompleted(true);
      setTimeout(() => setIsCompleted(false), 2000);
    }
  };

  return (
    <div 
      className={`
        card-modern rounded-xl p-6 mb-4 cursor-pointer
        transform transition-all duration-500 ease-out
        hover-lift hover-glow
        ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-8'}
        ${isCompleted ? 'bg-green-50 border-green-200' : 'bg-white border-gray-100'}
      `}
      onClick={handleCardClick}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Header da refeição */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`
            text-3xl transition-transform duration-300 ease-in-out
            ${isCompleted ? 'animate-bounce-soft' : 'hover-scale'}
          `}>
            {isCompleted ? '✅' : meal.emoji}
          </div>
          <div>
            <h3 className={`
              text-lg font-semibold transition-colors duration-300
              ${isCompleted ? 'text-green-700' : 'text-gray-800'}
            `}>
              {meal.title}
            </h3>
            <p className={`
              text-sm transition-colors duration-300
              ${isCompleted ? 'text-green-600' : 'text-gray-500'}
            `}>
              {meal.time}
            </p>
          </div>
        </div>
        
        {/* Toggle de notificação */}
        {onNotificationToggle && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNotificationToggle(meal.id, !notificationEnabled);
            }}
            className={`
              p-3 rounded-full transition-all duration-300 ease-in-out
              transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2
              ${notificationEnabled 
                ? 'bg-green-100 text-green-600 hover:bg-green-200 focus:ring-green-500 shadow-lg' 
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200 focus:ring-gray-500'
              }
            `}
            title={notificationEnabled ? 'Notificação ativada' : 'Notificação desativada'}
          >
            <svg 
              className={`
                w-5 h-5 transition-transform duration-300
                ${notificationEnabled ? 'animate-pulse-soft' : ''}
              `}
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
          </button>
        )}
      </div>

      {/* Lista de alimentos */}
      <div className="space-y-3 mb-4">
        {meal.foods.map((food, foodIndex) => (
          <div 
            key={foodIndex} 
            className={`
              flex justify-between items-center py-3 px-4 rounded-lg
              transition-all duration-300 ease-in-out
              transform hover:scale-[1.02] hover:shadow-md
              ${isCompleted 
                ? 'bg-green-50 border border-green-100' 
                : 'bg-gray-50 hover:bg-gray-100'
              }
            `}
            style={{ 
              animationDelay: `${(index * 0.1) + (foodIndex * 0.05)}s`,
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateX(0)' : 'translateX(-20px)'
            }}
          >
            <span className={`
              text-sm font-medium transition-colors duration-300
              ${isCompleted ? 'text-green-800' : 'text-gray-700'}
            `}>
              {food.name}
            </span>
            {food.protein > 0 && (
              <span className={`
                text-xs px-3 py-1 rounded-full font-medium
                transition-all duration-300 ease-in-out
                ${isCompleted 
                  ? 'bg-green-200 text-green-800' 
                  : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                }
              `}>
                {food.protein}g proteína
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Total de proteína */}
      <div className="border-t pt-4">
        <div className="flex justify-between items-center">
          <span className={`
            font-medium transition-colors duration-300
            ${isCompleted ? 'text-green-700' : 'text-gray-600'}
          `}>
            Total de Proteína:
          </span>
          <div className={`
            relative overflow-hidden
            text-xl font-bold px-4 py-2 rounded-full
            transition-all duration-500 ease-in-out
            ${isCompleted 
              ? 'bg-green-100 text-green-700 shadow-lg scale-110' 
              : 'bg-green-50 text-green-600 hover:bg-green-100 hover:scale-105'
            }
          `}>
            <span className="relative z-10">{meal.totalProtein}g</span>
            {isCompleted && (
              <div className="absolute inset-0 bg-gradient-to-r from-green-200 to-green-300 animate-shimmer"></div>
            )}
          </div>
        </div>
      </div>

      {/* Indicador de progresso visual */}
      <div className="mt-4">
        <div className="progress-bar">
          <div 
            className={`
              progress-fill transition-all duration-1000 ease-out
              ${isCompleted ? 'w-full' : 'w-0'}
            `}
            style={{ 
              transitionDelay: isCompleted ? '0.3s' : '0s'
            }}
          ></div>
        </div>
      </div>

      {/* Efeito de conclusão */}
      {isCompleted && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-4 right-4 text-green-500 animate-scale-in">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealCard;