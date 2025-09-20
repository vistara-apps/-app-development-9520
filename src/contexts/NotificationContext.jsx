import React, { createContext, useContext, useState } from 'react'

const NotificationContext = createContext()

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'New Member Joined',
      message: 'Jane Smith has joined the club',
      type: 'info',
      timestamp: '2024-12-18T10:30:00',
      read: false
    },
    {
      id: '2',
      title: 'Payment Received',
      message: 'Membership payment from John Doe',
      type: 'success',
      timestamp: '2024-12-18T09:15:00',
      read: false
    },
    {
      id: '3',
      title: 'Event Reminder',
      message: 'Championship Finals in 2 days',
      type: 'warning',
      timestamp: '2024-12-18T08:00:00',
      read: true
    }
  ])

  const addNotification = (notification) => {
    const newNotification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false
    }
    setNotifications(prev => [newNotification, ...prev])
  }

  const markAsRead = (id) => {
    setNotifications(prev => prev.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    ))
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })))
  }

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id))
  }

  const unreadCount = notifications.filter(n => !n.read).length

  const value = {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}