import React, { useState } from 'react'
import { CreditCard, Download, Filter, Search, CheckCircle, Clock, XCircle } from 'lucide-react'
import { format } from 'date-fns'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import Button from '../components/Button'
import Card from '../components/Card'

function Payments() {
  const { payments } = useData()
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterType, setFilterType] = useState('all')

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.userName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || payment.status === filterStatus
    const matchesType = filterType === 'all' || payment.type.toLowerCase().includes(filterType.toLowerCase())
    
    return matchesSearch && matchesStatus && matchesType
  }).sort((a, b) => new Date(b.date) - new Date(a.date))

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const totalRevenue = payments
    .filter(payment => payment.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0)

  const pendingRevenue = payments
    .filter(payment => payment.status === 'pending')
    .reduce((sum, payment) => sum + payment.amount, 0)

  const thisMonthRevenue = payments
    .filter(payment => {
      const paymentDate = new Date(payment.date)
      const now = new Date()
      return paymentDate.getMonth() === now.getMonth() && 
             paymentDate.getFullYear() === now.getFullYear() &&
             payment.status === 'completed'
    })
    .reduce((sum, payment) => sum + payment.amount, 0)

  const isAdmin = user?.role === 'admin'

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Payments</h1>
          <p className="text-text-secondary">Track payments and financial transactions</p>
        </div>
        {isAdmin && (
          <Button className="mt-4 sm:mt-0">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        )}
      </div>

      {/* Revenue Stats */}
      {isAdmin && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card>
            <Card.Content className="flex items-center">
              <div className="p-3 rounded-lg bg-green-100 mr-4">
                <CreditCard className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-text-secondary text-sm">Total Revenue</p>
                <p className="text-2xl font-semibold text-text-primary">${totalRevenue.toFixed(2)}</p>
              </div>
            </Card.Content>
          </Card>

          <Card>
            <Card.Content className="flex items-center">
              <div className="p-3 rounded-lg bg-blue-100 mr-4">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-text-secondary text-sm">This Month</p>
                <p className="text-2xl font-semibold text-text-primary">${thisMonthRevenue.toFixed(2)}</p>
              </div>
            </Card.Content>
          </Card>

          <Card>
            <Card.Content className="flex items-center">
              <div className="p-3 rounded-lg bg-yellow-100 mr-4">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-text-secondary text-sm">Pending</p>
                <p className="text-2xl font-semibold text-text-primary">${pendingRevenue.toFixed(2)}</p>
              </div>
            </Card.Content>
          </Card>
        </div>
      )}

      {/* Filters */}
      <Card>
        <Card.Content>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary h-4 w-4" />
              <input
                type="text"
                placeholder="Search by member name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-text-secondary" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border border-border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="border border-border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="membership">Membership</option>
                <option value="booking">Booking</option>
                <option value="event">Event</option>
              </select>
            </div>
          </div>
        </Card.Content>
      </Card>

      {/* Payments Table */}
      <Card>
        <Card.Header>
          <h3 className="text-lg font-medium">Payment History</h3>
        </Card.Header>
        <Card.Content>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 text-sm font-medium text-text-secondary">Date</th>
                  <th className="text-left py-3 text-sm font-medium text-text-secondary">Member</th>
                  <th className="text-left py-3 text-sm font-medium text-text-secondary">Type</th>
                  <th className="text-left py-3 text-sm font-medium text-text-secondary">Amount</th>
                  <th className="text-left py-3 text-sm font-medium text-text-secondary">Method</th>
                  <th className="text-left py-3 text-sm font-medium text-text-secondary">Status</th>
                  {isAdmin && <th className="text-left py-3 text-sm font-medium text-text-secondary">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.paymentId} className="border-b border-border hover:bg-bg">
                    <td className="py-3 text-sm text-text-primary">
                      {format(new Date(payment.date), 'MMM d, yyyy')}
                    </td>
                    <td className="py-3 text-sm text-text-primary">{payment.userName}</td>
                    <td className="py-3 text-sm text-text-primary">{payment.type}</td>
                    <td className="py-3 text-sm font-medium text-text-primary">
                      ${payment.amount.toFixed(2)}
                    </td>
                    <td className="py-3 text-sm text-text-secondary">{payment.method}</td>
                    <td className="py-3">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(payment.status)}
                        <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(payment.status)}`}>
                          {payment.status}
                        </span>
                      </div>
                    </td>
                    {isAdmin && (
                      <td className="py-3">
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline">
                            View
                          </Button>
                          {payment.status === 'pending' && (
                            <Button size="sm">
                              Approve
                            </Button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPayments.length === 0 && (
            <div className="text-center py-8">
              <CreditCard className="h-12 w-12 text-text-secondary mx-auto mb-4" />
              <p className="text-text-secondary">No payments found matching your criteria.</p>
            </div>
          )}
        </Card.Content>
      </Card>

      {/* Quick Actions for Members */}
      {!isAdmin && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <Card.Header>
              <h3 className="text-lg font-medium">Make a Payment</h3>
            </Card.Header>
            <Card.Content>
              <p className="text-text-secondary mb-4">
                Pay for membership dues, bookings, or events securely online.
              </p>
              <Button className="w-full">
                <CreditCard className="h-4 w-4 mr-2" />
                Pay Now
              </Button>
            </Card.Content>
          </Card>

          <Card>
            <Card.Header>
              <h3 className="text-lg font-medium">Payment Methods</h3>
            </Card.Header>
            <Card.Content>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-bg rounded-md">
                  <div className="flex items-center">
                    <div className="w-8 h-5 bg-blue-600 rounded mr-3"></div>
                    <span className="text-sm font-medium">•••• 4532</span>
                  </div>
                  <span className="text-xs text-text-secondary">Primary</span>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  Add Payment Method
                </Button>
              </div>
            </Card.Content>
          </Card>
        </div>
      )}
    </div>
  )
}

export default Payments