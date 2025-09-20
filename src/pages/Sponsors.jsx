import React, { useState } from 'react'
import { Plus, ExternalLink, Mail, Phone, MoreHorizontal, Edit, Trash2, Star } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import { useNotifications } from '../contexts/NotificationContext'
import Button from '../components/Button'
import Card from '../components/Card'
import Modal from '../components/Modal'

function Sponsors() {
  const { sponsors, addSponsor, updateSponsor, deleteSponsor } = useData()
  const { user } = useAuth()
  const { addNotification } = useNotifications()
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedSponsor, setSelectedSponsor] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    website: '',
    contactPerson: '',
    package: 'Bronze',
    description: ''
  })

  const packageColors = {
    'Bronze': 'bg-amber-100 text-amber-800',
    'Silver': 'bg-gray-100 text-gray-800',
    'Gold': 'bg-yellow-100 text-yellow-800',
    'Platinum': 'bg-purple-100 text-purple-800'
  }

  const resetForm = () => {
    setFormData({
      name: '',
      website: '',
      contactPerson: '',
      package: 'Bronze',
      description: ''
    })
  }

  const handleAddSponsor = (e) => {
    e.preventDefault()
    addSponsor(formData)
    addNotification({
      title: 'New Sponsor Added',
      message: `${formData.name} has been added as a ${formData.package} sponsor`,
      type: 'success'
    })
    resetForm()
    setShowAddModal(false)
  }

  const handleEditSponsor = (sponsor) => {
    setSelectedSponsor(sponsor)
    setFormData({
      name: sponsor.name,
      website: sponsor.website,
      contactPerson: sponsor.contactPerson,
      package: sponsor.package,
      description: sponsor.description
    })
    setShowEditModal(true)
  }

  const handleUpdateSponsor = (e) => {
    e.preventDefault()
    updateSponsor(selectedSponsor.sponsorId, formData)
    addNotification({
      title: 'Sponsor Updated',
      message: `${formData.name} sponsor information has been updated`,
      type: 'info'
    })
    resetForm()
    setShowEditModal(false)
    setSelectedSponsor(null)
  }

  const handleDeleteSponsor = () => {
    deleteSponsor(selectedSponsor.sponsorId)
    addNotification({
      title: 'Sponsor Removed',
      message: `${selectedSponsor.name} has been removed from sponsors`,
      type: 'warning'
    })
    setShowDeleteConfirm(false)
    setSelectedSponsor(null)
  }

  const isAdmin = user?.role === 'admin'

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Sponsors</h1>
          <p className="text-text-secondary">Manage club sponsors and partnerships</p>
        </div>
        {isAdmin && (
          <Button onClick={() => setShowAddModal(true)} className="mt-4 sm:mt-0">
            <Plus className="h-4 w-4 mr-2" />
            Add Sponsor
          </Button>
        )}
      </div>

      {/* Sponsor Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        {['Bronze', 'Silver', 'Gold', 'Platinum'].map((packageType) => {
          const count = sponsors.filter(sponsor => sponsor.package === packageType).length
          return (
            <Card key={packageType}>
              <Card.Content className="text-center">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-2 ${packageColors[packageType]}`}>
                  <Star className="h-3 w-3 mr-1" />
                  {packageType}
                </div>
                <p className="text-2xl font-semibold text-text-primary">{count}</p>
                <p className="text-text-secondary text-sm">sponsors</p>
              </Card.Content>
            </Card>
          )
        })}
      </div>

      {/* Sponsors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sponsors.map((sponsor) => (
          <Card key={sponsor.sponsorId} className="hover:shadow-md transition-shadow">
            <Card.Content>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-lg">
                        {sponsor.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-primary">{sponsor.name}</h3>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${packageColors[sponsor.package]}`}>
                        {sponsor.package}
                      </span>
                    </div>
                  </div>
                </div>
                {isAdmin && (
                  <div className="relative group">
                    <button className="p-1 rounded hover:bg-bg">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                    <div className="absolute right-0 mt-1 w-32 bg-surface border border-border rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                      <button
                        onClick={() => handleEditSponsor(sponsor)}
                        className="flex items-center w-full px-3 py-2 text-sm text-text-primary hover:bg-bg"
                      >
                        <Edit className="h-3 w-3 mr-2" />
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          setSelectedSponsor(sponsor)
                          setShowDeleteConfirm(true)
                        }}
                        className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-bg"
                      >
                        <Trash2 className="h-3 w-3 mr-2" />
                        Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                {sponsor.description}
              </p>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center text-text-secondary">
                  <Mail className="h-3 w-3 mr-2" />
                  {sponsor.contactPerson}
                </div>
                {sponsor.website && (
                  <div className="flex items-center">
                    <ExternalLink className="h-3 w-3 mr-2 text-text-secondary" />
                    <a 
                      href={sponsor.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 text-sm"
                    >
                      Visit Website
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="w-full">
                  View Details
                </Button>
              </div>
            </Card.Content>
          </Card>
        ))}
      </div>

      {sponsors.length === 0 && (
        <Card>
          <Card.Content className="text-center py-8">
            <Star className="h-12 w-12 text-text-secondary mx-auto mb-4" />
            <p className="text-text-secondary">No sponsors found. Start building partnerships!</p>
          </Card.Content>
        </Card>
      )}

      {/* Sponsor Benefits */}
      <Card>
        <Card.Header>
          <h3 className="text-lg font-medium">Sponsor Benefits</h3>
        </Card.Header>
        <Card.Content>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(packageColors).map(([packageType, colorClass]) => (
              <div key={packageType} className="space-y-3">
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
                  <Star className="h-3 w-3 mr-1" />
                  {packageType}
                </div>
                <ul className="text-sm text-text-secondary space-y-1">
                  <li>• Logo on website</li>
                  <li>• Event mentions</li>
                  {(packageType === 'Silver' || packageType === 'Gold' || packageType === 'Platinum') && (
                    <li>• Newsletter inclusion</li>
                  )}
                  {(packageType === 'Gold' || packageType === 'Platinum') && (
                    <li>• Event banners</li>
                  )}
                  {packageType === 'Platinum' && (
                    <li>• Exclusive events</li>
                  )}
                </ul>
              </div>
            ))}
          </div>
        </Card.Content>
      </Card>

      {/* Add Sponsor Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false)
          resetForm()
        }}
        title="Add New Sponsor"
        size="lg"
      >
        <form onSubmit={handleAddSponsor} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Company Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Website
              </label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://example.com"
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Contact Person
              </label>
              <input
                type="text"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Sponsorship Package
            </label>
            <select
              value={formData.package}
              onChange={(e) => setFormData({ ...formData, package: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="Bronze">Bronze</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
            </select>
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
              placeholder="Brief description of the sponsor's business and partnership"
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
            <Button type="submit">Add Sponsor</Button>
          </div>
        </form>
      </Modal>

      {/* Edit Sponsor Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setSelectedSponsor(null)
          resetForm()
        }}
        title="Edit Sponsor"
        size="lg"
      >
        <form onSubmit={handleUpdateSponsor} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Company Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Website
              </label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                placeholder="https://example.com"
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Contact Person
              </label>
              <input
                type="text"
                value={formData.contactPerson}
                onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Sponsorship Package
            </label>
            <select
              value={formData.package}
              onChange={(e) => setFormData({ ...formData, package: e.target.value })}
              className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="Bronze">Bronze</option>
              <option value="Silver">Silver</option>
              <option value="Gold">Gold</option>
              <option value="Platinum">Platinum</option>
            </select>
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
              placeholder="Brief description of the sponsor's business and partnership"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => {
                setShowEditModal(false)
                setSelectedSponsor(null)
                resetForm()
              }}
            >
              Cancel
            </Button>
            <Button type="submit">Update Sponsor</Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false)
          setSelectedSponsor(null)
        }}
        title="Remove Sponsor"
      >
        <div className="space-y-4">
          <p className="text-text-secondary">
            Are you sure you want to remove <strong>{selectedSponsor?.name}</strong> from your sponsors? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <Button 
              variant="outline" 
              onClick={() => {
                setShowDeleteConfirm(false)
                setSelectedSponsor(null)
              }}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteSponsor}>
              Remove Sponsor
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default Sponsors