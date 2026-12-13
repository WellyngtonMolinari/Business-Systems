'use client';

import { motion } from 'framer-motion';
import { Clock, Utensils, Info } from 'lucide-react';
import { Meal } from '@/data/diet';

interface MealCardProps {
  meal: Meal;
  index: number;
  onDetailClick: (meal: Meal) => void;
}

export default function MealCard({ meal, index, onDetailClick }: MealCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer group"
      onClick={() => onDetailClick(meal)}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2 text-blue-600">
          <Clock className="w-5 h-5" />
          <span className="font-bold text-lg">{meal.time}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Utensils className="w-4 h-4" />
          <span className="text-sm font-medium">{meal.title}</span>
        </div>
      </div>

      <div className="space-y-3">
        {meal.foods.map((food, foodIndex) => (
          <motion.div
            key={foodIndex}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: (index * 0.1) + (foodIndex * 0.05), duration: 0.3 }}
            className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg"
          >
            <span className="text-gray-700 text-sm">{food.name}</span>
            {food.protein > 0 && (
              <span className="text-blue-600 font-semibold text-sm">
                {food.protein}g
              </span>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-medium">Total de Proteína:</span>
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: (index * 0.1) + 0.3, duration: 0.3 }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold"
            >
              {meal.totalProtein}g
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-1 text-gray-400 hover:text-blue-600 transition-colors opacity-0 group-hover:opacity-100"
            >
              <Info className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}