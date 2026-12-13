'use client';

import { motion } from 'framer-motion';
import { Calendar, Zap, Award, Clock } from 'lucide-react';

interface DietHeaderProps {
  totalMeals: number;
  totalProtein: number;
  avgProteinPerMeal: number;
}

export default function DietHeader({ totalMeals, totalProtein, avgProteinPerMeal }: DietHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-8"
    >
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent mb-4"
      >
        Dieta Rica em Proteína
      </motion.h1>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto"
      >
        Plano nutricional otimizado para maximizar a ingestão de proteínas ao longo do dia
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
      >
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center justify-center mb-2">
            <Calendar className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-gray-800">{totalMeals}</div>
          <div className="text-sm text-gray-600">Refeições</div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center justify-center mb-2">
            <Zap className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-gray-800">{totalProtein}g</div>
          <div className="text-sm text-gray-600">Proteína Total</div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center justify-center mb-2">
            <Award className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-gray-800">{avgProteinPerMeal}g</div>
          <div className="text-sm text-gray-600">Média/Refeição</div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-100">
          <div className="flex items-center justify-center mb-2">
            <Clock className="w-6 h-6 text-orange-500" />
          </div>
          <div className="text-2xl font-bold text-gray-800">15h</div>
          <div className="text-sm text-gray-600">Período Ativo</div>
        </div>
      </motion.div>
    </motion.div>
  );
}