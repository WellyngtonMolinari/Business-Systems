'use client';

import { Meal } from '../utils/dietData';

interface MealDetailModalProps {
  meal: Meal | null;
  onClose: () => void;
}

export default function MealDetailModal({ meal, onClose }: MealDetailModalProps) {
  if (!meal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="meal-detail-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-blue-100">{meal.time}</p>
              <h2 id="meal-detail-title" className="mt-1 text-2xl font-bold">
                {meal.emoji} {meal.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes"
              className="rounded-full bg-white/15 px-3 py-1 text-xl hover:bg-white/25"
            >
              ×
            </button>
          </div>
          <p className="mt-5 text-3xl font-bold">{meal.totalProtein}g</p>
          <p className="text-sm text-blue-100">Proteína estimada nesta refeição</p>
        </div>

        <div className="space-y-3 p-6">
          <h3 className="font-semibold text-slate-800">Alimentos da refeição</h3>
          {meal.foods.map((food, index) => (
            <div key={index} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
              <span className="text-sm text-slate-700">{food.name}</span>
              <span className="shrink-0 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                {food.protein > 0 ? `${food.protein}g proteína` : 'Complemento'}
              </span>
            </div>
          ))}
          <p className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs text-blue-800">
            Os valores são estimativas do projeto e podem variar conforme os alimentos e as porções utilizadas.
          </p>
        </div>
      </section>
    </div>
  );
}
