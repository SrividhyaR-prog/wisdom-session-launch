import React, { useState } from 'react';
import { Search, Star, Clock, Users, Award, TrendingUp, Calendar, MessageCircle, Video, Phone, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import MentorCard from '@/components/MentorCard';
import SessionPackage from '@/components/SessionPackage';
import BookingModal from '@/components/BookingModal';
import MentorDashboard from '@/components/MentorDashboard';

const Index = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeView, setActiveView] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleBookSession = (mentor) => {
    if (!user) {
      navigate('/auth?redirect=' + encodeURIComponent(window.location.pathname));
      return;
    }
    setSelectedMentor(mentor);
    setIsBookingOpen(true);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const mentors = [
    {
      id: 1,
      name: "Nidhi Sharma",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      specialization: "UX Design Mentor",
      description: "Senior UX Designer at Google with 8+ years of experience",
      rating: 4.9,
      reviews: 234,
      verified: true,
      topRated: true,
      sessions: [
        { type: "Mini Call", duration: "15 mins", price: 250, description: "Quick career advice" },
        { type: "1:1 Discussion", duration: "60 mins", price: 900, description: "Deep dive session" },
        { type: "Mentorship Package", duration: "4 sessions", price: 3400, description: "Complete guidance" }
      ],
      categories: ["UX Design", "Career Advice"]
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      specialization: "Software Engineering",
      description: "Staff Engineer at Microsoft, Interview Expert",
      rating: 4.8,
      reviews: 189,
      verified: true,
      topRated: true,
      sessions: [
        { type: "Mock Interview", duration: "45 mins", price: 800, description: "Technical interview prep" },
        { type: "Code Review", duration: "30 mins", price: 500, description: "Code feedback session" },
        { type: "Career Guidance", duration: "90 mins", price: 1200, description: "Complete career roadmap" }
      ],
      categories: ["Interview Prep", "Career Advice"]
    },
    {
      id: 3,
      name: "Priya Patel",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      specialization: "Product Management",
      description: "Product Lead at Stripe, Ex-Amazon PM",
      rating: 4.9,
      reviews: 156,
      verified: true,
      topRated: false,
      sessions: [
        { type: "Product Strategy", duration: "60 mins", price: 1000, description: "Strategic product decisions" },
        { type: "Portfolio Review", duration: "45 mins", price: 750, description: "PM portfolio feedback" },
        { type: "PM Interview Prep", duration: "90 mins", price: 1300, description: "Complete interview preparation" }
      ],
      categories: ["Product Management", "Interview Prep"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', count: 120 },
    { id: 'ux-design', name: 'UX Design', count: 45 },
    { id: 'career-advice', name: 'Career Advice', count: 67 },
    { id: 'interview-prep', name: 'Interview Prep', count: 38 },
    { id: 'product-management', name: 'Product Management', count: 29 },
    { id: 'engineering', name: 'Engineering', count: 52 }
  ];

  const stats = [
    { label: "Sessions Booked", value: "1M+", icon: Calendar },
    { label: "Expert Mentors", value: "10K+", icon: Users },
    { label: "Success Stories", value: "50K+", icon: TrendingUp },
    { label: "User Rating", value: "4.9★", icon: Star }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Designer",
      content: "The mentorship helped me land my dream job at Netflix. Amazing experience!",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face"
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      content: "Best investment I made for my career. The mock interviews were incredibly helpful.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face"
    }
  ];

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         mentor.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           mentor.categories.some(cat => cat.toLowerCase().replace(' ', '-') === selectedCategory);
    return matchesSearch && matchesCategory;
  });

  if (activeView === 'dashboard') {
    return <MentorDashboard onBack={() => setActiveView('home')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MentorHub
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" onClick={() => setActiveView('home')}>Home</Button>
              <Button variant="ghost">Find Mentors</Button>
              <Button variant="ghost" onClick={() => setActiveView('dashboard')}>Dashboard</Button>
              {user ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Welcome, {user.user_metadata?.full_name || user.email}</span>
                  <Button variant="ghost" size="icon" onClick={handleSignOut}>
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Button 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  onClick={() => navigate('/auth')}
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Share your knowledge,{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                grow together
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Connect with expert mentors or share your expertise. Book sessions, get guidance, 
              and accelerate your career growth.
            </p>
            <div className="flex justify-center space-x-4 mb-12">
              {user ? (
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-3">
                  Find Your Mentor
                </Button>
              ) : (
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-3"
                  onClick={() => navigate('/auth')}
                >
                  Get Started Free
                </Button>
              )}
              <Button size="lg" variant="outline" className="px-8 py-3">
                Become a Mentor
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl mb-3 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get started in just three simple steps
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Pick a Mentor", description: "Browse through expert mentors and find the perfect match for your needs", icon: Search },
              { step: "02", title: "Book a Session", description: "Choose from various session types and book at your convenient time", icon: Calendar },
              { step: "03", title: "Gain Insights", description: "Learn from experts and accelerate your career growth", icon: TrendingUp }
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <item.icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="relative max-w-md mx-auto mb-8">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search mentors or skills..."
                className="pl-10 py-3 text-lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={selectedCategory === category.id ? 
                    "bg-gradient-to-r from-blue-600 to-purple-600" : ""
                  }
                >
                  {category.name} ({category.count})
                </Button>
              ))}
            </div>
          </div>

          {/* Mentors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.map((mentor) => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                onBookSession={handleBookSession}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What our users say</h2>
            <p className="text-gray-600">Real stories from real people</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Avatar className="w-12 h-12 mr-4">
                      <AvatarImage src={testimonial.avatar} />
                      <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-gray-600 text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-gray-700 italic">"{testimonial.content}"</p>
                  <div className="flex text-yellow-400 mt-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">MentorHub</span>
              </div>
              <p className="text-gray-400">
                Connecting mentors and mentees worldwide for career growth and knowledge sharing.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Mentees</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Find Mentors</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Book Sessions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Mentors</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Become a Mentor</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Resources</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MentorHub. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        mentor={selectedMentor}
      />
    </div>
  );
};

export default Index;
