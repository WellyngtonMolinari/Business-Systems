'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Clock, Play, Pause, RotateCcw } from 'lucide-react';

interface MealTimerProps {
  mealTime: string;
  mealTitle: string;
}

export default function MealTimer({ mealTime, mealTitle }: MealTimerProps) {
  const [timeUntilMeal, setTimeUntilMeal] = useState<string>('');
  const [isActive, setIsActive] = useState(false);
  const [customTimer, setCustomTimer] = useState(0);
  const [customTimerActive, setCustomTimerActive] = useState(false);

  useEffect(() => {
    const calculateTimeUntilMeal = () => {
      const now = new Date();
      const [hours, minutes] = mealTime.replace('h', ':').split(':').map(Number);
      
      const mealDate = new Date();
      mealDate.setHours(hours, minutes || 0, 0, 0);
      
      // Se já passou da hora hoje, calcular para amanhã
      if (mealDate <= now) {
        mealDate.setDate(mealDate.getDate() + 1);
      }
      
      const diff = mealDate.getTime() - now.getTime();
      const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
      const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      return `${hoursLeft}h ${minutesLeft}m`;
    };

    const timer = setInterval(() => {
      setTimeUntilMeal(calculateTimeUntilMeal());
    }, 60000); // Atualiza a cada minuto

    setTimeUntilMeal(calculateTimeUntilMeal());
    
    return () => clearInterval(timer);
  }, [mealTime]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (customTimerActive && customTimer > 0) {
      interval = setInterval(() => {
        setCustomTimer(prev => {
          if (prev <= 1) {
            setCustomTimerActive(false);
            // Aqui poderia adicionar notificação
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [customTimerActive, customTimer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startCustomTimer = (minutes: number) => {
    setCustomTimer(minutes * 60);
    setCustomTimerActive(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-100"
    >
      <div className="flex items-center gap-2 mb-3">
        <Bell className="w-4 h-4 text-orange-500" />
        <span className="font-medium text-gray-800 text-sm">Próxima Refeição</span>
      </div>
      
      <div className="text-center mb-4">
        <div className="text-lg font-bold text-gray-800">{mealTitle}</div>
        <div className="text-sm text-gray-600">{mealTime}</div>
        <div className="text-orange-600 font-semibold">{timeUntilMeal}</div>
      </div>

      {/* Custom Timer */}
      <div className="border-t pt-3">
        <div className="text-xs text-gray-600 mb-2">Timer Personalizado</div>
        
        {customTimer > 0 ? (
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-blue-600 mb-2">
              {formatTime(customTimer)}
            </div>
            <div className="flex justify-center gap-2">
              <button
                onClick={() => setCustomTimerActive(!customTimerActive)}
                className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg transition-colors"
              >
                {customTimerActive ? <Pause className="w-4 h-4 text-blue-600" /> : <Play className="w-4 h-4 text-blue-600" />}
              </button>
              <button
                onClick={() => {
                  setCustomTimer(0);
                  setCustomTimerActive(false);
                }}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <RotateCcw className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-1">
            {[5, 10, 15, 30].map(minutes => (
              <button
                key={minutes}
                onClick={() => startCustomTimer(minutes)}
                className="flex-1 py-1 px-2 text-xs bg-gray-100 hover:bg-blue-100 hover:text-blue-600 rounded transition-colors"
              >
                {minutes}min
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}