'use client';

import { useEffect, useState } from 'react';

interface MealTimerProps {
  mealTime: string;
  mealTitle: string;
}

export default function MealTimer({ mealTime, mealTitle }: MealTimerProps) {
  const [timeUntilMeal, setTimeUntilMeal] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const [hours, minutes] = mealTime.split(':').map(Number);
      const target = new Date();
      target.setHours(hours, minutes, 0, 0);
      if (target <= new Date()) target.setDate(target.getDate() + 1);

      const difference = target.getTime() - Date.now();
      const hoursLeft = Math.floor(difference / 3600000);
      const minutesLeft = Math.floor((difference % 3600000) / 60000);
      setTimeUntilMeal(`${hoursLeft}h ${minutesLeft}min`);
    };

    updateCountdown();
    const interval = window.setInterval(updateCountdown, 60000);
    return () => window.clearInterval(interval);
  }, [mealTime]);

  useEffect(() => {
    if (!timerActive || seconds <= 0) return;
    const interval = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          setTimerActive(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerActive, seconds]);

  const formatTimer = (value: number) =>
    `${Math.floor(value / 60).toString().padStart(2, '0')}:${(value % 60).toString().padStart(2, '0')}`;

  const startTimer = (minutes: number) => {
    setSeconds(minutes * 60);
    setTimerActive(true);
  };

  return (
    <section className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <span className="text-xl">⏰</span>
        Próxima refeição
      </div>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-bold text-slate-800">{mealTitle}</p>
          <p className="text-sm text-slate-500">Às {mealTime}</p>
        </div>
        <p className="text-lg font-bold text-orange-600">{timeUntilMeal}</p>
      </div>
      <div className="mt-4 border-t border-slate-100 pt-4">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">Timer rápido</p>
        {seconds > 0 ? (
          <div className="flex items-center justify-between">
            <span className="font-mono text-2xl font-bold text-blue-700">{formatTimer(seconds)}</span>
            <div className="flex gap-2">
              <button type="button" onClick={() => setTimerActive((active) => !active)} className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
                {timerActive ? 'Pausar' : 'Continuar'}
              </button>
              <button type="button" onClick={() => { setSeconds(0); setTimerActive(false); }} className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700">
                Zerar
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {[5, 10, 15, 30].map((minutes) => (
              <button key={minutes} type="button" onClick={() => startTimer(minutes)} className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700">
                {minutes} min
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
