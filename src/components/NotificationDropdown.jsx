import React from 'react'
import { format } from 'date-fns'
import { Check, X, CheckCheck } from 'lucide-react'
import { useNotifications } from '../contexts/NotificationContext'

function NotificationDropdown({ onClose }) {
  const { notifications, markAsRead, markAllAsRead, deleteNotification } = useNotifications()

  const getTypeColor = (type) => {
    switch (type) {
      case 'success': return 'text-green-600'
      case 'warning': return 'text-yellow-600'
      case 'error': return 'text-red-600'
      default: return 'text-blue-600'
    }
  }

  return (
    <div className="absolute right-0 mt-2 w-80 bg-surface border border-border rounded-md shadow-lg z-50">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium">Notifications</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={markAllAsRead}
              className="text-sm text-primary hover:text-primary/80"
            >
              <CheckCheck className="h-4 w-4" />
            </button>
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-4 text-center text-text-secondary">
            No notifications
          </div>
        ) : (
          <div className="py-2">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`px-4 py-3 border-b border-border last:border-b-0 hover:bg-bg ${
                  !notification.read ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${getTypeColor(notification.type)}`}>
                      {notification.title}
                    </p>
                    <p className="text-sm text-text-secondary mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-text-secondary mt-1">
                      {format(new Date(notification.timestamp), 'MMM d, h:mm a')}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 ml-2">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-primary hover:text-primary/80"
                      >
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="text-text-secondary hover:text-red-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default NotificationDropdown