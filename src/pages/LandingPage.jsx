import React from 'react'
import { Play, ArrowRight, Users, Calendar, CreditCard, Award } from 'lucide-react'
import Button from '../components/Button'

function LandingPage({ onLogin }) {
  const features = [
    {
      icon: Users,
      title: 'Member Management',
      description: 'Streamline member registration, renewals, and profile management with our intuitive admin dashboard.'
    },
    {
      icon: Calendar,
      title: 'Event Planning',
      description: 'Create, manage, and track events with RSVP functionality and automated notifications.'
    },
    {
      icon: CreditCard,
      title: 'Integrated Payments',
      description: 'Secure payment processing for memberships, events, and facility bookings with automated invoicing.'
    },
    {
      icon: Award,
      title: 'Sponsor Marketplace',
      description: 'Connect with local sponsors and create new revenue streams for your club.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      {/* Navigation */}
      <nav className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">C</span>
            </div>
            <span className="text-white text-xl font-bold">ClubSphere</span>
          </div>
          
          <div className="flex items-center space-x-6">
            <a href="#features" className="text-white hover:text-white/80 transition-colors">Features</a>
            <a href="#pricing" className="text-white hover:text-white/80 transition-colors">Pricing</a>
            <a href="#about" className="text-white hover:text-white/80 transition-colors">About</a>
            <Button variant="ghost" className="text-white border-white hover:bg-white/10" onClick={onLogin}>
              Sign In
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              Unify Your Club: Manage Members, Events, and Revenue
              <span className="text-yellow-300"> Seamlessly</span>
            </h1>
            
            <p className="text-xl text-white/90 leading-relaxed">
              A modern web platform for local sports clubs to manage memberships, events, bookings, payments, and community engagement. Transform how your club operates with our all-in-one solution.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-white text-blue-600 hover:bg-white/90 font-semibold px-8 py-4"
                onClick={onLogin}
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="lg"
                className="text-white border-white hover:bg-white/10 px-8 py-4"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-white text-lg font-semibold">Club Dashboard</h3>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/80 text-sm">Active Members</span>
                      <span className="text-white font-semibold">248</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-green-400 h-2 rounded-full w-3/4"></div>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/80 text-sm">Monthly Revenue</span>
                      <span className="text-white font-semibold">$12,450</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-blue-400 h-2 rounded-full w-4/5"></div>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/80 text-sm">Upcoming Events</span>
                      <span className="text-white font-semibold">8</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-purple-400 h-2 rounded-full w-2/3"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-primary mb-4">
              Everything Your Club Needs
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Streamline operations, engage members, and grow revenue with our comprehensive platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Club?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join hundreds of clubs already using ClubSphere to streamline operations and engage their communities.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-white/90 font-semibold px-8 py-4"
            onClick={onLogin}
          >
            Start Your Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default LandingPage