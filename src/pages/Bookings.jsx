import React, { useState } from 'react'
import { Plus, Clock, User, MapPin, Calendar, MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import { useNotifications } from '../contexts/NotificationContext'
import Button from '../components/Button'
import Card from '../components/Card'
import Modal from '../components/Modal'

function Bookings() {
  const { bookings, members, addBooking, updateBooking, deleteBooking } = useData()
  const { user } = useAuth()
  const { addNotification } = useNotifications()
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [view, setView] = useState('upcoming') // upcoming, past, all

  const [formData, setFormData] = useState({
    facilityName: '',
    userName: '',
    startTime: '',
    endTime: '',
    purpose: ''
  })

  const facilities = [
    'Court 1',
    'Court 2', 
    'Court 3',
    'Main Hall',
    'Training Room',
    'Conference Room'
  ]

  const now = new Date()
  const filteredBookings = bookings.filter(booking => {
    const bookingDate = new Date(booking.startTime)
    switch (view) {
      case 'upcoming':
        return bookingDate >= now
      case 'past':
        return bookingDate < now
      default:
        return true
    }
  }).sort((a, b) => new Date(a.startTime) - new Date(b.startTime))

  const resetForm = () => {
    setFormData({
      facilityName: '',
      userName: '',
      startTime: '',
      endTime: '',
      purpose: ''
    })
  }

  const handleAddBooking = (e) => {
    e.preventDefault()
    addBooking(formData)
    addNotification({
      title: 'New Booking Created',
      message: `${formData.facilityName} booked for ${formData.purpose}`,
      type: 'success'
    })
    resetForm()
    setShowAddModal(false)
  }

  const handleEditBooking = (booking) => {
    setSelectedBooking(booking)
    setFormData({
      facilityName: booking.facilityName,
      userName: booking.userName,
      startTime: booking.startTime.slice(0, 16),
      endTime: booking.endTime.slice(0, 16),
      purpose: booking.purpose
    })
    setShowEditModal(true)
  }

  const handleUpdateBooking = (e) => {
    e.preventDefault()
    updateBooking(selectedBooking.bookingId, formData)
    addNotification({
      title: 'Booking Updated',
      message: `Booking for ${formData.facilityName} has been updated`,
      type: 'info'
    })
    resetForm()
    setShowEditModal(false)
    setSelectedBooking(null)
  }

  const handleDeleteBooking = () => {
    deleteBooking(selectedBooking.bookingId)
    addNotification({
      title: 'Booking Cancelled',
      message: `Booking for ${selectedBooking.facilityName} has been cancelled`,
      type: 'warning'
    })
    setShowDeleteConfirm(false)
    setSelectedBooking(null)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const isAdmin = user?.role === 'admin'

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Bookings</h1>
          <p className="text-text-secondary">Manage facility bookings and reservations</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="mt-4 sm:mt-0">
          <Plus className="h-4 w-4 mr-2" />
          New Booking
        </Button>
      </div>

      {/* View Toggle */}
      <Card>
        <Card.Content>
          <div className="flex space-x-1 bg-bg rounded-lg p-1">
            {['upcoming', 'past', 'all'].map((viewOption) => (
              <button
                key={viewOption}
                onClick={() => setView(viewOption)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize ${
                  view === viewOption
                    ? 'bg-surface text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {viewOption} Bookings
              </button>
            ))}
          </div>
        </Card.Content>
      </Card>

      {/* Bookings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBookings.map((booking) => (
          <Card key={booking.bookingId} className="hover:shadow-md transition-shadow">
            <Card.Content>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-text-primary">{booking.facilityName}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm mb-1">{booking.purpose}</p>
                </div>
                {(isAdmin || booking.userName === `${user?.firstName} ${user?.lastName}`) && (
                  <div className="relative group">
                    <button className="p-1 rounded hover:bg-bg">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                    <div className="absolute right-0 mt-1 w-32 bg-surface border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                      <button
                        onClick={() => handleEditBooking(booking)}
                        className="flex items-center w-full px-3 py-2 text-sm text-text-primary hover:bg-bg"
                      >
                        <Edit className="h-3 w-3 mr-2" />
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          setSelectedBooking(booking)
                          setShowDeleteConfirm(true)
                        }}
                        className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-bg"
                      >
                        <Trash2 className="h-3 w-3 mr-2" />
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex items-center text-text-secondary text-sm">
                  <User className="h-4 w-4 mr-2" />
                  {booking.userName}
                </div>
                <div className="flex items-center text-text-secondary text-sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  {format(new Date(booking.startTime), 'EEEE, MMMM d, yyyy')}
                </div>
                <div className="flex items-center text-text-secondary text-sm">
                  <Clock className="h-4 w-4 mr-2" />
                  {format(new Date(booking.startTime), 'h:mm a')} - {format(new Date(booking.endTime), 'h:mm a')}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <span className={`px-2 py-1 text-xs rounded-full ${getPaymentStatusColor(booking.paymentStatus)}`}>
                  Payment: {booking.paymentStatus}
                </span>
                {booking.paymentStatus === 'pending' && (
                  <Button size="sm" variant="outline">
                    Pay Now
                  </Button>
                )}
              </div>
            </Card.Content>
          </Card>
        ))}
      </div>

      {filteredBookings.length === 0 && (
        <Card>
          <Card.Content className="text-center py-8">
            <Clock className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">No {view} bookings found.</p>
          </Card.Content>
        </Card>
      )}

      {/* Add Booking Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          resetForm()
        }}
        title="Create New Booking"
        size="lg"
      >
        <form onSubmit={handleAddBooking} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Facility
              </label>
              <select
                value={formData.facilityName}
                onChange={(e) => setFormData({ ...formData, facilityName: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select a facility</option>
                {facilities.map((facility) => (
                  <option key={facility} value={facility}>{facility}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Member
              </label>
              <select
                value={formData.userName}
                onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select a member</option>
                {members.map((member) => (
                  <option key={member.userId} value={`${member.firstName} ${member.lastName}`}>
                    {member.firstName} {member.lastName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Start Date & Time
              </label>
              <input
                type="datetime-local"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                End Date & Time
              </label>
              <input
                type="datetime-local"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Purpose
            </label>
            <input
              type="text"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              placeholder="e.g., Training session, Private lesson, Team meeting"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => {
                setShowAddModal(false)
                resetForm()
              }}
            >
              Cancel
            </Button>
            <Button type="submit">Create Booking</Button>
          </div>
        </form>
      </Modal>

      {/* Edit Booking Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setSelectedBooking(null)
          resetForm()
        }}
        title="Edit Booking"
        size="lg"
      >
        <form onSubmit={handleUpdateBooking} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Facility
              </label>
              <select
                value={formData.facilityName}
                onChange={(e) => setFormData({ ...formData, facilityName: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select a facility</option>
                {facilities.map((facility) => (
                  <option key={facility} value={facility}>{facility}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Member
              </label>
              <select
                value={formData.userName}
                onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              >
                <option value="">Select a member</option>
                {members.map((member) => (
                  <option key={member.userId} value={`${member.firstName} ${member.lastName}`}>
                    {member.firstName} {member.lastName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Start Date & Time
              </label>
              <input
                type="datetime-local"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                End Date & Time
              </label>
              <input
                type="datetime-local"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Purpose
            </label>
            <input
              type="text"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              placeholder="e.g., Training session, Private lesson, Team meeting"
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => {
                setShowEditModal(false)
                setSelectedBooking(null)
                resetForm()
              }}
            >
              Cancel
            </Button>
            <Button type="submit">Update Booking</Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false)
          setSelectedBooking(null)
        }}
        title="Cancel Booking"
      >
        <div className="space-y-4">
          <p className="text-text-secondary">
            Are you sure you want to cancel the booking for <strong>{selectedBooking?.facilityName}</strong> on {selectedBooking && format(new Date(selectedBooking.startTime), 'MMMM d, yyyy')}? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <Button 
              variant="outline" 
              onClick={() => {
                setShowDeleteConfirm(false)
                setSelectedBooking(null)
              }}
            >
              Keep Booking
            </Button>
            <Button variant="destructive" onClick={handleDeleteBooking}>
              Cancel Booking
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Bookings