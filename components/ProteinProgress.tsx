'use client';

import { motion } from 'framer-motion';
import { Target, TrendingUp } from 'lucide-react';

interface ProteinProgressProps {
  current: number;
  min: number;
  max: number;
}

export default function ProteinProgress({ current, min, max }: ProteinProgressProps) {
  const percentage = (current / max) * 100;
  const isGoalMet = current >= min;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 shadow-lg border border-blue-100"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
          <Target className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Meta Diária de Proteína</h3>
          <p className="text-gray-600 text-sm">Objetivo: {min}-{max}g por dia</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-gray-800">{current}g</span>
          <div className="flex items-center gap-2">
            <TrendingUp className={`w-5 h-5 ${isGoalMet ? 'text-green-500' : 'text-orange-500'}`} />
            <span className={`font-semibold ${isGoalMet ? 'text-green-600' : 'text-orange-600'}`}>
              {isGoalMet ? 'Meta Atingida!' : `Faltam ${min - current}g`}
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(percentage, 100)}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className={`h-4 rounded-full ${
                isGoalMet 
                  ? 'bg-gradient-to-r from-green-400 to-green-600' 
                  : 'bg-gradient-to-r from-blue-400 to-purple-600'
              }`}
            />
          </div>
          
          {/* Marcador da meta mínima */}
          <div 
            className="absolute top-0 h-4 w-1 bg-yellow-500 rounded-full"
            style={{ left: `${(min / max) * 100}%` }}
          />
        </div>

        <div className="flex justify-between text-sm text-gray-600">
          <span>0g</span>
          <span className="text-yellow-600 font-medium">{min}g (mín)</span>
          <span>{max}g (máx)</span>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="text-center p-3 bg-white/60 rounded-lg">
            <div className="text-lg font-bold text-blue-600">{Math.round(percentage)}%</div>
            <div className="text-xs text-gray-600">Progresso</div>
          </div>
          <div className="text-center p-3 bg-white/60 rounded-lg">
            <div className="text-lg font-bold text-purple-600">{current}g</div>
            <div className="text-xs text-gray-600">Atual</div>
          </div>
          <div className="text-center p-3 bg-white/60 rounded-lg">
            <div className="text-lg font-bold text-green-600">{max - current}g</div>
            <div className="text-xs text-gray-600">Restante</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}