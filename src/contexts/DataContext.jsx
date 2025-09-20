import React, { createContext, useContext, useState } from 'react'

const DataContext = createContext()

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export function DataProvider({ children }) {
  const [members, setMembers] = useState([
    {
      userId: '1',
      email: 'john.doe@email.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'member',
      membershipStatus: 'active',
      membershipType: 'Premium',
      joinDate: '2024-01-15',
      phone: '+1 234 567 8900'
    },
    {
      userId: '2',
      email: 'jane.smith@email.com',
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'member',
      membershipStatus: 'active',
      membershipType: 'Basic',
      joinDate: '2024-02-01',
      phone: '+1 234 567 8901'
    },
    {
      userId: '3',
      email: 'mike.wilson@email.com',
      firstName: 'Mike',
      lastName: 'Wilson',
      role: 'admin',
      membershipStatus: 'active',
      membershipType: 'Premium',
      joinDate: '2023-12-01',
      phone: '+1 234 567 8902'
    }
  ])

  const [events, setEvents] = useState([
    {
      eventId: '1',
      title: 'Weekly Training Session',
      description: 'Regular training for all skill levels',
      startTime: '2024-12-20T18:00:00',
      endTime: '2024-12-20T20:00:00',
      location: 'Main Court',
      maxAttendees: 20,
      currentAttendees: 12,
      type: 'training'
    },
    {
      eventId: '2',
      title: 'Championship Finals',
      description: 'Annual club championship final match',
      startTime: '2024-12-22T15:00:00',
      endTime: '2024-12-22T18:00:00',
      location: 'Center Court',
      maxAttendees: 100,
      currentAttendees: 85,
      type: 'competition'
    },
    {
      eventId: '3',
      title: 'Social Mixer',
      description: 'Meet and greet with refreshments',
      startTime: '2024-12-25T19:00:00',
      endTime: '2024-12-25T22:00:00',
      location: 'Club Lounge',
      maxAttendees: 50,
      currentAttendees: 32,
      type: 'social'
    }
  ])

  const [bookings, setBookings] = useState([
    {
      bookingId: '1',
      facilityName: 'Court 1',
      userName: 'John Doe',
      startTime: '2024-12-20T14:00:00',
      endTime: '2024-12-20T16:00:00',
      purpose: 'Practice Session',
      status: 'confirmed',
      paymentStatus: 'paid'
    },
    {
      bookingId: '2',
      facilityName: 'Court 2',
      userName: 'Jane Smith',
      startTime: '2024-12-21T10:00:00',
      endTime: '2024-12-21T12:00:00',
      purpose: 'Private Lesson',
      status: 'confirmed',
      paymentStatus: 'pending'
    }
  ])

  const [payments, setPayments] = useState([
    {
      paymentId: '1',
      userName: 'John Doe',
      amount: 150.00,
      type: 'Membership',
      status: 'completed',
      date: '2024-12-01T10:00:00',
      method: 'Credit Card'
    },
    {
      paymentId: '2',
      userName: 'Jane Smith',
      amount: 25.00,
      type: 'Court Booking',
      status: 'pending',
      date: '2024-12-18T14:30:00',
      method: 'PayPal'
    }
  ])

  const [sponsors, setSponsors] = useState([
    {
      sponsorId: '1',
      name: 'SportsTech Pro',
      website: 'https://sportstechpro.com',
      logoUrl: '/logos/sportstech.png',
      contactPerson: 'Sarah Johnson',
      package: 'Gold',
      description: 'Premium sports equipment and technology solutions'
    },
    {
      sponsorId: '2',
      name: 'Healthy Nutrition Co',
      website: 'https://healthynutrition.com',
      logoUrl: '/logos/nutrition.png',
      contactPerson: 'Mark Davis',
      package: 'Silver',
      description: 'Sports nutrition and wellness products'
    }
  ])

  const addMember = (member) => {
    const newMember = {
      ...member,
      userId: Date.now().toString(),
      joinDate: new Date().toISOString().split('T')[0]
    }
    setMembers(prev => [...prev, newMember])
  }

  const updateMember = (userId, updates) => {
    setMembers(prev => prev.map(member => 
      member.userId === userId ? { ...member, ...updates } : member
    ))
  }

  const deleteMember = (userId) => {
    setMembers(prev => prev.filter(member => member.userId !== userId))
  }

  const addEvent = (event) => {
    const newEvent = {
      ...event,
      eventId: Date.now().toString(),
      currentAttendees: 0
    }
    setEvents(prev => [...prev, newEvent])
  }

  const updateEvent = (eventId, updates) => {
    setEvents(prev => prev.map(event => 
      event.eventId === eventId ? { ...event, ...updates } : event
    ))
  }

  const deleteEvent = (eventId) => {
    setEvents(prev => prev.filter(event => event.eventId !== eventId))
  }

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      bookingId: Date.now().toString(),
      status: 'confirmed',
      paymentStatus: 'pending'
    }
    setBookings(prev => [...prev, newBooking])
  }

  const updateBooking = (bookingId, updates) => {
    setBookings(prev => prev.map(booking => 
      booking.bookingId === bookingId ? { ...booking, ...updates } : booking
    ))
  }

  const deleteBooking = (bookingId) => {
    setBookings(prev => prev.filter(booking => booking.bookingId !== bookingId))
  }

  const addSponsor = (sponsor) => {
    const newSponsor = {
      ...sponsor,
      sponsorId: Date.now().toString()
    }
    setSponsors(prev => [...prev, newSponsor])
  }

  const updateSponsor = (sponsorId, updates) => {
    setSponsors(prev => prev.map(sponsor => 
      sponsor.sponsorId === sponsorId ? { ...sponsor, ...updates } : sponsor
    ))
  }

  const deleteSponsor = (sponsorId) => {
    setSponsors(prev => prev.filter(sponsor => sponsor.sponsorId !== sponsorId))
  }

  const value = {
    members,
    events,
    bookings,
    payments,
    sponsors,
    addMember,
    updateMember,
    deleteMember,
    addEvent,
    updateEvent,
    deleteEvent,
    addBooking,
    updateBooking,
    deleteBooking,
    addSponsor,
    updateSponsor,
    deleteSponsor
  }

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  )
}