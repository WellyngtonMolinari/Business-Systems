// Tipos para notificações
export interface NotificationConfig {
  mealId: string;
  title: string;
  body: string;
  time: string;
  enabled: boolean;
}

// Verificar se o navegador suporta notificações
export const isNotificationSupported = (): boolean => {
  return 'Notification' in window;
};

// Solicitar permissão para notificações
export const requestNotificationPermission = async (): Promise<NotificationPermission> => {
  if (!isNotificationSupported()) {
    throw new Error('Notificações não são suportadas neste navegador');
  }
  
  return await Notification.requestPermission();
};

// Verificar status da permissão
export const getNotificationPermission = (): NotificationPermission => {
  if (!isNotificationSupported()) {
    return 'denied';
  }
  return Notification.permission;
};

// Enviar notificação imediata
export const sendNotification = (title: string, options?: NotificationOptions): Notification | null => {
  if (getNotificationPermission() !== 'granted') {
    console.warn('Permissão para notificações não concedida');
    return null;
  }

  const defaultOptions: NotificationOptions = {
    icon: '/icon-192x192.png',
    badge: '/icon-192x192.png',
    tag: 'diet-reminder',
    requireInteraction: true,
    ...options
  };

  return new Notification(title, defaultOptions);
};

// Calcular tempo até próxima refeição em milissegundos
export const getTimeUntilMeal = (mealTime: string): number => {
  const now = new Date();
  const [hours, minutes] = mealTime.split(':').map(Number);
  
  const mealDate = new Date();
  mealDate.setHours(hours, minutes, 0, 0);
  
  // Se o horário já passou hoje, agendar para amanhã
  if (mealDate.getTime() <= now.getTime()) {
    mealDate.setDate(mealDate.getDate() + 1);
  }
  
  return mealDate.getTime() - now.getTime();
};

// Agendar notificação para uma refeição
export const scheduleNotification = (
  mealId: string,
  mealTitle: string,
  mealTime: string,
  callback?: () => void
): NodeJS.Timeout | null => {
  const timeUntil = getTimeUntilMeal(mealTime);
  
  if (timeUntil <= 0) {
    return null;
  }

  const timeoutId = setTimeout(() => {
    const notification = sendNotification(
      `🍽️ Hora da refeição!`,
      {
        body: `É hora do seu ${mealTitle.toLowerCase()} (${mealTime})`,
        tag: `meal-${mealId}`,
        data: { mealId, mealTime }
      }
    );

    if (notification) {
      notification.onclick = () => {
        window.focus();
        notification.close();
        if (callback) callback();
      };
    }
  }, timeUntil);

  return timeoutId;
};

// Agendar notificação de lembrete (15 minutos antes)
export const scheduleReminderNotification = (
  mealId: string,
  mealTitle: string,
  mealTime: string,
  callback?: () => void
): NodeJS.Timeout | null => {
  const timeUntil = getTimeUntilMeal(mealTime) - (15 * 60 * 1000); // 15 minutos antes
  
  if (timeUntil <= 0) {
    return null;
  }

  const timeoutId = setTimeout(() => {
    const notification = sendNotification(
      `⏰ Lembrete de refeição`,
      {
        body: `Em 15 minutos: ${mealTitle.toLowerCase()} (${mealTime})`,
        tag: `reminder-${mealId}`,
        data: { mealId, mealTime, type: 'reminder' }
      }
    );

    if (notification) {
      notification.onclick = () => {
        window.focus();
        notification.close();
        if (callback) callback();
      };
    }
  }, timeUntil);

  return timeoutId;
};

// Cancelar notificação agendada
export const cancelScheduledNotification = (timeoutId: NodeJS.Timeout): void => {
  clearTimeout(timeoutId);
};

// Gerenciador de múltiplas notificações
export class NotificationManager {
  private scheduledNotifications: Map<string, NodeJS.Timeout[]> = new Map();

  // Agendar todas as notificações para uma refeição
  scheduleForMeal(
    mealId: string,
    mealTitle: string,
    mealTime: string,
    options: {
      enableReminder?: boolean;
      callback?: () => void;
    } = {}
  ): void {
    this.cancelForMeal(mealId);

    const timeoutIds: NodeJS.Timeout[] = [];

    // Notificação principal
    const mainTimeoutId = scheduleNotification(mealId, mealTitle, mealTime, options.callback);
    if (mainTimeoutId) {
      timeoutIds.push(mainTimeoutId);
    }

    // Notificação de lembrete (se habilitada)
    if (options.enableReminder) {
      const reminderTimeoutId = scheduleReminderNotification(mealId, mealTitle, mealTime, options.callback);
      if (reminderTimeoutId) {
        timeoutIds.push(reminderTimeoutId);
      }
    }

    if (timeoutIds.length > 0) {
      this.scheduledNotifications.set(mealId, timeoutIds);
    }
  }

  // Cancelar notificações para uma refeição específica
  cancelForMeal(mealId: string): void {
    const timeoutIds = this.scheduledNotifications.get(mealId);
    if (timeoutIds) {
      timeoutIds.forEach(id => cancelScheduledNotification(id));
      this.scheduledNotifications.delete(mealId);
    }
  }

  // Cancelar todas as notificações
  cancelAll(): void {
    this.scheduledNotifications.forEach((timeoutIds) => {
      timeoutIds.forEach(id => cancelScheduledNotification(id));
    });
    this.scheduledNotifications.clear();
  }

  // Obter status das notificações agendadas
  getScheduledMeals(): string[] {
    return Array.from(this.scheduledNotifications.keys());
  }
}

// Instância global do gerenciador
export const notificationManager = new NotificationManager();