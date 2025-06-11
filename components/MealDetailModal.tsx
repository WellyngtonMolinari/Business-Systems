'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Utensils, Target, Info } from 'lucide-react';
import { Meal } from '@/data/diet';

interface MealDetailModalProps {
  meal: Meal | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MealDetailModal({ meal, isOpen, onClose }: MealDetailModalProps) {
  if (!meal) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
                      <Utensils className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">{meal.title}</h2>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{meal.time}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Protein Summary */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-800">Resumo Proteico</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600 mb-1">{meal.totalProtein}g</div>
                  <div className="text-sm text-gray-600">Total de proteína nesta refeição</div>
                </div>

                {/* Foods List */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    Alimentos
                  </h3>
                  {meal.foods.map((food, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.3 }}
                      className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                    >
                      <span className="text-gray-700">{food.name}</span>
                      <div className="flex items-center gap-2">
                        {food.protein > 0 ? (
                          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm font-medium">
                            {food.protein}g proteína
                          </span>
                        ) : (
                          <span className="text-gray-400 text-sm">Complemento</span>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Tips */}
                <div className="mt-6 p-4 bg-green-50 rounded-xl border border-green-100">
                  <h4 className="font-semibold text-green-800 mb-2">💡 Dicas para esta refeição:</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    {meal.id === 'breakfast' && (
                      <>
                        <li>• Prepare os ovos de diferentes formas para variar</li>
                        <li>• O leite pode ser substituído por bebida vegetal fortificada</li>
                      </>
                    )}
                    {meal.id === 'morning-snack' && (
                      <>
                        <li>• Prepare o sanduíche na noite anterior</li>
                        <li>• A pasta de amendoim adiciona gorduras saudáveis</li>
                      </>
                    )}
                    {meal.id === 'lunch' && (
                      <>
                        <li>• Varie os temperos do frango para não enjoar</li>
                        <li>• Inclua vegetais coloridos para mais nutrientes</li>
                      </>
                    )}
                    {meal.id === 'afternoon-snack' && (
                      <>
                        <li>• A omelete pode ser feita no microondas rapidamente</li>
                        <li>• Varie as frutas conforme a estação</li>
                      </>
                    )}
                    {meal.id === 'dinner' && (
                      <>
                        <li>• Ideal consumir até 2h após o treino</li>
                        <li>• Batata-doce fornece carboidratos de qualidade</li>
                      </>
                    )}
                    {meal.id === 'night-snack' && (
                      <>
                        <li>• Evite comer muito próximo ao horário de dormir</li>
                        <li>• A caseína do leite ajuda na recuperação noturna</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}