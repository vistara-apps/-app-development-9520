import React from 'react'
import { Users, Calendar, Clock, CreditCard, TrendingUp, AlertCircle } from 'lucide-react'
import { useData } from '../contexts/DataContext'
import { useAuth } from '../contexts/AuthContext'
import Card from '../components/Card'

function Dashboard() {
  const { members, events, bookings, payments } = useData()
  const { user } = useAuth()

  const stats = [
    {
      title: 'Total Members',
      value: members.length,
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-100'
    },
    {
      title: 'Upcoming Events',
      value: events.filter(event => new Date(event.startTime) > new Date()).length,
      icon: Calendar,
      color: 'text-green-600',
      bg: 'bg-green-100'
    },
    {
      title: 'Active Bookings',
      value: bookings.filter(booking => booking.status === 'confirmed').length,
      icon: Clock,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100'
    },
    {
      title: 'Monthly Revenue',
      value: `$${payments.reduce((sum, payment) => sum + payment.amount, 0).toFixed(2)}`,
      icon: CreditCard,
      color: 'text-purple-600',
      bg: 'bg-purple-100'
    }
  ]

  const recentEvents = events
    .filter(event => new Date(event.startTime) > new Date())
    .slice(0, 3)
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))

  const recentMembers = members
    .sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate))
    .slice(0, 5)

  const pendingPayments = payments.filter(payment => payment.status === 'pending')

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-text-primary">Dashboard</h1>
          <p className="text-text-secondary">Welcome back, {user?.firstName}!</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            All Systems Operational
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <Card.Content className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bg} mr-4`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-text-secondary text-sm">{stat.title}</p>
                  <p className="text-2xl font-semibold text-text-primary">{stat.value}</p>
                </div>
              </Card.Content>
            </Card>
          )
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Events */}
        <Card>
          <Card.Header>
            <h3 className="text-lg font-medium">Upcoming Events</h3>
          </Card.Header>
          <Card.Content>
            {recentEvents.length > 0 ? (
              <div className="space-y-3">
                {recentEvents.map((event) => (
                  <div key={event.eventId} className="flex items-center justify-between p-3 bg-bg rounded-md">
                    <div>
                      <p className="font-medium text-text-primary">{event.title}</p>
                      <p className="text-sm text-text-secondary">
                        {new Date(event.startTime).toLocaleDateString()} at {event.location}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-primary">
                      {event.currentAttendees}/{event.maxAttendees}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-text-secondary">No upcoming events</p>
            )}
          </Card.Content>
        </Card>

        {/* Recent Members */}
        <Card>
          <Card.Header>
            <h3 className="text-lg font-medium">Recent Members</h3>
          </Card.Header>
          <Card.Content>
            <div className="space-y-3">
              {recentMembers.map((member) => (
                <div key={member.userId} className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium mr-3">
                      {member.firstName[0]}{member.lastName[0]}
                    </div>
                    <div>
                      <p className="font-medium text-text-primary">{member.firstName} {member.lastName}</p>
                      <p className="text-sm text-text-secondary">{member.membershipType}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    member.membershipStatus === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {member.membershipStatus}
                  </span>
                </div>
              ))}
            </div>
          </Card.Content>
        </Card>

        {/* Pending Payments */}
        <Card>
          <Card.Header>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">Pending Payments</h3>
              {pendingPayments.length > 0 && (
                <AlertCircle className="h-5 w-5 text-yellow-600" />
              )}
            </div>
          </Card.Header>
          <Card.Content>
            {pendingPayments.length > 0 ? (
              <div className="space-y-3">
                {pendingPayments.map((payment) => (
                  <div key={payment.paymentId} className="flex items-center justify-between p-3 bg-yellow-50 rounded-md">
                    <div>
                      <p className="font-medium text-text-primary">{payment.userName}</p>
                      <p className="text-sm text-text-secondary">{payment.type}</p>
                    </div>
                    <span className="font-medium text-yellow-700">
                      ${payment.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center text-green-600">
                <TrendingUp className="h-4 w-4 mr-2" />
                <span className="text-sm">All payments up to date</span>
              </div>
            )}
          </Card.Content>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard