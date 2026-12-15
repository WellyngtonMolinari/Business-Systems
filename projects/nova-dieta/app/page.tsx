'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Header from './components/Header';
import MealCard from './components/MealCard';
import MealDetailModal from './components/MealDetailModal';
import MealTimer from './components/MealTimer';
import DietSummary from './components/DietSummary';
import NotificationScheduler from './components/NotificationScheduler';
import { dietData, Meal } from './utils/dietData';

interface NotificationSettings {
  [mealId: string]: boolean;
}

const HomePage: React.FC = () => {
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({});
  const [currentTime, setCurrentTime] = useState<string>('');
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);

  // Atualizar horário atual
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('pt-BR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Carregar configurações de notificação do localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('dietNotificationSettings');
    if (savedSettings) {
      setNotificationSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Salvar configurações de notificação
  const handleNotificationToggle = (mealId: string, enabled: boolean) => {
    const newSettings = {
      ...notificationSettings,
      [mealId]: enabled
    };
    setNotificationSettings(newSettings);
    localStorage.setItem('dietNotificationSettings', JSON.stringify(newSettings));
  };

  // Verificar se é próximo ao horário de uma refeição
  const getUpcomingMeal = () => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    
    for (const meal of dietData) {
      const [hours, minutes] = meal.time.split(':').map(Number);
      const mealMinutes = hours * 60 + minutes;
      const timeDiff = mealMinutes - currentMinutes;
      
      // Se a refeição é nas próximas 30 minutos
      if (timeDiff > 0 && timeDiff <= 30) {
        return { meal, minutesUntil: timeDiff };
      }
    }
    return null;
  };

  const upcomingMeal = getUpcomingMeal();

  const getNextMeal = () => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    return dietData.find((meal) => {
      const [hours, minutes] = meal.time.split(':').map(Number);
      return hours * 60 + minutes > currentMinutes;
    }) || dietData[0];
  };

  const nextMeal = getNextMeal();

  return (
    <>
      <Head>
        <title>Minha Dieta - Controle Nutricional</title>
        <meta name="description" content="Aplicativo para controle de dieta com notificações automáticas" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <main className="max-w-4xl mx-auto px-4 py-8">
          {/* Alerta de próxima refeição */}
          {upcomingMeal && (
            <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg animate-pulse">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">⏰</span>
                <div>
                  <h3 className="font-semibold text-yellow-800">
                    Próxima refeição em {upcomingMeal.minutesUntil} minutos
                  </h3>
                  <p className="text-sm text-yellow-700">
                    {upcomingMeal.meal.title} às {upcomingMeal.meal.time}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Resumo da dieta e contagem regressiva */}
          <div className="mb-8 grid gap-5 md:grid-cols-2">
            <DietSummary />
            <MealTimer mealTime={nextMeal.time} mealTitle={nextMeal.title} />
          </div>

          {/* Painel de notificações */}
          <div className="mb-6">
            <button
              onClick={() => setShowNotificationPanel(!showNotificationPanel)}
              className="w-full p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🔔</span>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-800">Configurações de Notificação</h3>
                    <p className="text-sm text-gray-500">
                      {Object.values(notificationSettings).filter(Boolean).length} refeições ativas
                    </p>
                  </div>
                </div>
                <svg 
                  className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                    showNotificationPanel ? 'rotate-180' : ''
                  }`} 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </button>
            
            {showNotificationPanel && (
              <div className="mt-4 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
                <NotificationScheduler 
                  notificationSettings={notificationSettings}
                  onPermissionChange={(permission) => {
                    console.log('Permissão alterada:', permission);
                  }}
                />
              </div>
            )}
          </div>

          {/* Horário atual */}
          <div className="mb-6 text-center">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-sm text-gray-600">Horário atual:</span>
              <span className="font-mono text-lg font-semibold text-blue-600">{currentTime}</span>
            </div>
          </div>

          {/* Lista de refeições */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Refeições do Dia</h2>
            
            {dietData.map((meal) => (
              <MealCard
                key={meal.id}
                meal={meal}
                onNotificationToggle={handleNotificationToggle}
                notificationEnabled={notificationSettings[meal.id] || false}
                onDetailClick={() => setSelectedMeal(meal)}
              />
            ))}
          </div>

          {/* Dicas */}
          <div className="mt-12 p-6 bg-blue-50 rounded-xl">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">💡 Dicas Importantes</h3>
            <ul className="space-y-2 text-sm text-blue-700">
              <li>• Ative as notificações para não perder os horários das refeições</li>
              <li>• Mantenha-se hidratado bebendo água ao longo do dia</li>
              <li>• Ajuste as quantidades conforme sua necessidade e orientação profissional</li>
              <li>• Esta dieta fornece aproximadamente 188g de proteína por dia</li>
            </ul>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-100 mt-12">
          <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
            <p>Desenvolvido para controle nutricional pessoal</p>
          </div>
        </footer>
      </div>
      <MealDetailModal meal={selectedMeal} onClose={() => setSelectedMeal(null)} />
    </>
  );
};

export default HomePage;