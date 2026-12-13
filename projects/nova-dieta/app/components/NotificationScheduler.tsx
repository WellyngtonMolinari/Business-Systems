import React, { useEffect, useState } from 'react';
import { dietData } from '../utils/dietData';
import {
  notificationManager,
  requestNotificationPermission,
  getNotificationPermission,
  isNotificationSupported
} from '../utils/notificationUtils';

interface NotificationSchedulerProps {
  notificationSettings: { [mealId: string]: boolean };
  onPermissionChange?: (permission: NotificationPermission) => void;
}

const NotificationScheduler: React.FC<NotificationSchedulerProps> = ({
  notificationSettings,
  onPermissionChange
}) => {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [isLoading, setIsLoading] = useState(false);

  // Verificar permissão inicial
  useEffect(() => {
    if (isNotificationSupported()) {
      setPermission(getNotificationPermission());
    }
  }, []);

  // Agendar/cancelar notificações baseado nas configurações
  useEffect(() => {
    // Cancelar todas as notificações primeiro
    notificationManager.cancelAll();

    // Se não temos permissão, não agendar nada
    if (permission !== 'granted') {
      return;
    }

    // Agendar notificações para refeições habilitadas
    dietData.forEach(meal => {
      if (notificationSettings[meal.id]) {
        notificationManager.scheduleForMeal(
          meal.id,
          meal.title,
          meal.time,
          {
            enableReminder: true,
            callback: () => {
              console.log(`Notificação disparada para: ${meal.title}`);
            }
          }
        );
      }
    });

    // Cleanup ao desmontar o componente
    return () => {
      notificationManager.cancelAll();
    };
  }, [notificationSettings, permission]);

  // Solicitar permissão
  const handleRequestPermission = async () => {
    if (!isNotificationSupported()) {
      alert('Seu navegador não suporta notificações');
      return;
    }

    setIsLoading(true);
    try {
      const newPermission = await requestNotificationPermission();
      setPermission(newPermission);
      if (onPermissionChange) {
        onPermissionChange(newPermission);
      }
    } catch (error) {
      console.error('Erro ao solicitar permissão:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Testar notificação
  const handleTestNotification = () => {
    if (permission !== 'granted') {
      alert('Permissão para notificações não concedida');
      return;
    }

    const notification = new Notification('🧪 Teste de Notificação', {
      body: 'Esta é uma notificação de teste do seu app de dieta!',
      icon: '/icon-192x192.png',
      tag: 'test-notification'
    });

    notification.onclick = () => {
      window.focus();
      notification.close();
    };
  };

  const getPermissionStatus = () => {
    switch (permission) {
      case 'granted':
        return {
          text: 'Notificações ativadas',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          icon: '✅'
        };
      case 'denied':
        return {
          text: 'Notificações bloqueadas',
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          icon: '❌'
        };
      default:
        return {
          text: 'Permissão pendente',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          icon: '⚠️'
        };
    }
  };

  const status = getPermissionStatus();
  const enabledMealsCount = Object.values(notificationSettings).filter(Boolean).length;

  if (!isNotificationSupported()) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-2">
          <span className="text-gray-500">❌</span>
          <span className="text-sm text-gray-600">
            Notificações não são suportadas neste navegador
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Status das notificações */}
      <div className={`p-4 rounded-lg ${status.bgColor}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-xl">{status.icon}</span>
            <div>
              <h3 className={`font-medium ${status.color}`}>
                {status.text}
              </h3>
              <p className="text-sm text-gray-600">
                {enabledMealsCount} refeições com notificação ativa
              </p>
            </div>
          </div>
          
          {permission === 'default' && (
            <button
              onClick={handleRequestPermission}
              disabled={isLoading}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors duration-200"
            >
              {isLoading ? 'Solicitando...' : 'Ativar'}
            </button>
          )}
        </div>
      </div>

      {/* Controles adicionais */}
      {permission === 'granted' && (
        <div className="flex space-x-3">
          <button
            onClick={handleTestNotification}
            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200"
          >
            🧪 Testar Notificação
          </button>
          
          <button
            onClick={() => notificationManager.cancelAll()}
            className="flex-1 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors duration-200"
          >
            🚫 Cancelar Todas
          </button>
        </div>
      )}

      {/* Informações sobre notificações agendadas */}
      {permission === 'granted' && enabledMealsCount > 0 && (
        <div className="p-3 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 mb-2">
            Próximas notificações agendadas:
          </h4>
          <div className="space-y-1">
            {dietData
              .filter(meal => notificationSettings[meal.id])
              .map(meal => (
                <div key={meal.id} className="flex items-center justify-between text-xs text-blue-700">
                  <span>{meal.emoji} {meal.title}</span>
                  <span className="font-mono">{meal.time}</span>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Instruções */}
      {permission === 'denied' && (
        <div className="p-3 bg-orange-50 rounded-lg">
          <p className="text-sm text-orange-700">
            <strong>Como ativar notificações:</strong><br />
            1. Clique no ícone de cadeado na barra de endereços<br />
            2. Altere as configurações de notificação para "Permitir"<br />
            3. Recarregue a página
          </p>
        </div>
      )}
    </div>
  );
};

export default NotificationScheduler;
