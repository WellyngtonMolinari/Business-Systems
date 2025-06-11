'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { dietData, totalDailyProtein, proteinGoal } from '@/data/diet';
import DietHeader from '@/components/DietHeader';
import ProteinProgress from '@/components/ProteinProgress';
import MealCard from '@/components/MealCard';
import MealDetailModal from '@/components/MealDetailModal';
import MealTimer from '@/components/MealTimer';
import { Meal } from '@/data/diet';

export default function Home() {
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const avgProteinPerMeal = Math.round(totalDailyProtein / dietData.length);

  const handleMealClick = (meal: Meal) => {
    setSelectedMeal(meal);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMeal(null);
  };

  // Encontrar próxima refeição
  const getNextMeal = () => {
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTime = currentHour + currentMinute / 60;

    for (const meal of dietData) {
      const [hours, minutes] = meal.time.replace('h', ':').split(':').map(Number);
      const mealTime = hours + (minutes || 0) / 60;
      
      if (mealTime > currentTime) {
        return meal;
      }
    }
    
    // Se não encontrou nenhuma refeição hoje, retorna a primeira de amanhã
    return dietData[0];
  };

  const nextMeal = getNextMeal();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234F46E5' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Header */}
          <DietHeader 
            totalMeals={dietData.length}
            totalProtein={totalDailyProtein}
            avgProteinPerMeal={avgProteinPerMeal}
          />

          {/* Progress Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mb-8 grid lg:grid-cols-4 gap-6"
          >
            <div className="lg:col-span-3">
              <ProteinProgress 
                current={totalDailyProtein}
                min={proteinGoal.min}
                max={proteinGoal.max}
              />
            </div>
            <div className="lg:col-span-1">
              <MealTimer 
                mealTime={nextMeal.time}
                mealTitle={nextMeal.title}
              />
            </div>
          </motion.div>

          {/* Meals Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mb-8"
          >
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3"
            >
              <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
              Cronograma de Refeições
            </motion.h2>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {dietData.map((meal, index) => (
                <MealCard 
                  key={meal.id} 
                  meal={meal} 
                  index={index} 
                  onDetailClick={handleMealClick}
                />
              ))}
            </div>
          </motion.div>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 shadow-lg border border-green-100"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Dicas Importantes
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.7, duration: 0.4 }}
                className="flex items-start gap-2"
              >
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Ajuste as quantidades conforme sua necessidade individual</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.8, duration: 0.4 }}
                className="flex items-start gap-2"
              >
                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Mantenha hidratação adequada ao longo do dia</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.9, duration: 0.4 }}
                className="flex items-start gap-2"
              >
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Varie as fontes de proteína para melhor absorção</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.0, duration: 0.4 }}
                className="flex items-start gap-2"
              >
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Consulte um nutricionista para personalização</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 0.6 }}
            className="text-center mt-12 py-6 text-gray-500 text-sm"
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
              <span>Dieta Rica em Proteína</span>
              <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            </div>
            <p>Desenvolvido para otimizar sua ingestão diária de proteínas</p>
          </motion.footer>
        </div>
      </div>

      {/* Modal */}
      <MealDetailModal 
        meal={selectedMeal}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
}