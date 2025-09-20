import React, { useState } from 'react'
import { Plus, Calendar, Clock, MapPin, Users, MoreHorizontal, Edit, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import { useNotifications } from '../contexts/NotificationContext'
import Button from '../components/Button'
import Card from '../components/Card'
import Modal from '../components/Modal'

function Events() {
  const { events, addEvent, updateEvent, deleteEvent } = useData()
  const { user } = useAuth()
  const { addNotification } = useNotifications()
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [view, setView] = useState('upcoming') // upcoming, past, all

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    location: '',
    maxAttendees: '',
    type: 'training'
  })

  const now = new Date()
  const filteredEvents = events.filter(event => {
    const eventDate = new Date(event.startTime)
    switch (view) {
      case 'upcoming':
        return eventDate >= now
      case 'past':
        return eventDate < now
      default:
        return true
    }
  }).sort((a, b) => new Date(a.startTime) - new Date(b.startTime))

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      location: '',
      maxAttendees: '',
      type: 'training'
    })
  }

  const handleAddEvent = (e) => {
    e.preventDefault()
    addEvent({
      ...formData,
      maxAttendees: parseInt(formData.maxAttendees)
    })
    addNotification({
      title: 'New Event Created',
      message: `${formData.title} has been scheduled`,
      type: 'success'
    })
    resetForm()
    setShowAddModal(false)
  }

  const handleEditEvent = (event) => {
    setSelectedEvent(event)
    setFormData({
      title: event.title,
      description: event.description,
      startTime: event.startTime.slice(0, 16),
      endTime: event.endTime.slice(0, 16),
      location: event.location,
      maxAttendees: event.maxAttendees.toString(),
      type: event.type
    })
    setShowEditModal(true)
  }

  const handleUpdateEvent = (e) => {
    e.preventDefault()
    updateEvent(selectedEvent.eventId, {
      ...formData,
      maxAttendees: parseInt(formData.maxAttendees)
    })
    addNotification({
      title: 'Event Updated',
      message: `${formData.title} has been updated`,
      type: 'info'
    })
    resetForm()
    setShowEditModal(false)
    setSelectedEvent(null)
  }

  const handleDeleteEvent = () => {
    deleteEvent(selectedEvent.eventId)
    addNotification({
      title: 'Event Cancelled',
      message: `${selectedEvent.title} has been cancelled`,
      type: 'warning'
    })
    setShowDeleteConfirm(false)
    setSelectedEvent(null)
  }

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'training':
        return 'bg-blue-100 text-blue-800'
      case 'competition':
        return 'bg-red-100 text-red-800'
      case 'social':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const isAdmin = user?.role === 'admin'

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Events</h1>
          <p className="text-text-secondary">Manage club events and activities</p>
        </div>
        {isAdmin && (
          <Button onClick={() => setShowAddModal(true)} className="mt-4 sm:mt-0">
            <Plus className="h-4 w-4 mr-2" />
            Create Event
          </Button>
        )}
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
                {viewOption} Events
              </button>
            ))}
          </div>
        </Card.Content>
      </Card>

      {/* Events Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredEvents.map((event) => (
          <Card key={event.eventId} className="hover:shadow-md transition-shadow">
            <Card.Content>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-text-primary">{event.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getEventTypeColor(event.type)}`}>
                      {event.type}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm mb-3">{event.description}</p>
                </div>
                {isAdmin && (
                  <div className="relative group">
                    <button className="p-1 rounded hover:bg-bg">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                    <div className="absolute right-0 mt-1 w-32 bg-surface border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                      <button
                        onClick={() => handleEditEvent(event)}
                        className="flex items-center w-full px-3 py-2 text-sm text-text-primary hover:bg-bg"
                      >
                        <Edit className="h-3 w-3 mr-2" />
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          setSelectedEvent(event)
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
                  <Calendar className="h-4 w-4 mr-2" />
                  {format(new Date(event.startTime), 'EEEE, MMMM d, yyyy')}
                </div>
                <div className="flex items-center text-text-secondary text-sm">
                  <Clock className="h-4 w-4 mr-2" />
                  {format(new Date(event.startTime), 'h:mm a')} - {format(new Date(event.endTime), 'h:mm a')}
                </div>
                <div className="flex items-center text-text-secondary text-sm">
                  <MapPin className="h-4 w-4 mr-2" />
                  {event.location}
                </div>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center text-text-secondary text-sm">
                    <Users className="h-4 w-4 mr-2" />
                    {event.currentAttendees}/{event.maxAttendees} attending
                  </div>
                  <div className="w-20 bg-border rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${(event.currentAttendees / event.maxAttendees) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  disabled={event.currentAttendees >= event.maxAttendees}
                >
                  {event.currentAttendees >= event.maxAttendees ? 'Event Full' : 'RSVP'}
                </Button>
              </div>
            </Card.Content>
          </Card>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <Card>
          <Card.Content className="text-center py-8">
            <Calendar className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">No {view} events found.</p>
          </Card.Content>
        </Card>
      )}

      {/* Add Event Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          resetForm()
        }}
        title="Create New Event"
        size="lg"
      >
        <form onSubmit={handleAddEvent} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Event Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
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
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Event Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="training">Training</option>
                <option value="competition">Competition</option>
                <option value="social">Social</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Max Attendees
              </label>
              <input
                type="number"
                value={formData.maxAttendees}
                onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
                min="1"
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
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
            <Button type="submit">Create Event</Button>
          </div>
        </form>
      </Modal>

      {/* Edit Event Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setSelectedEvent(null)
          resetForm()
        }}
        title="Edit Event"
        size="lg"
      >
        <form onSubmit={handleUpdateEvent} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Event Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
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
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Event Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="training">Training</option>
                <option value="competition">Competition</option>
                <option value="social">Social</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Max Attendees
              </label>
              <input
                type="number"
                value={formData.maxAttendees}
                onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
                min="1"
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => {
                setShowEditModal(false)
                setSelectedEvent(null)
                resetForm()
              }}
            >
              Cancel
            </Button>
            <Button type="submit">Update Event</Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false)
          setSelectedEvent(null)
        }}
        title="Cancel Event"
      >
        <div className="space-y-4">
          <p className="text-text-secondary">
            Are you sure you want to cancel <strong>{selectedEvent?.title}</strong>? This action cannot be undone and all attendees will be notified.
          </p>
          <div className="flex justify-end space-x-3">
            <Button 
              variant="outline" 
              onClick={() => {
                setShowDeleteConfirm(false)
                setSelectedEvent(null)
              }}
            >
              Keep Event
            </Button>
            <Button variant="destructive" onClick={handleDeleteEvent}>
              Cancel Event
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Events