import React, { useState } from 'react';
import { Calendar, Filter, Search, Sparkles } from 'lucide-react';
import { events } from '../../data/events';
import { Event } from '../../types';
import { EventCard } from '../events/EventCard';
import { EventFilters } from '../events/EventFilters';
import { Leaderboard } from '../leaderboard/Leaderboard';

export const UserDashboard: React.FC = () => {
  const [selectedType, setSelectedType] = useState<Event['eventType'] | 'All'>('All');
  const [selectedDay, setSelectedDay] = useState<number | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<string | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Filter events based on selected criteria
  const filteredEvents = events.filter(event => {
    const matchesType = selectedType === 'All' || event.eventType === selectedType;
    const matchesDay = selectedDay === 'All' || event.day === selectedDay;
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const matchesSearch = searchTerm === '' || 
      event.themedEventName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.event.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesType && matchesDay && matchesCategory && matchesSearch;
  });

  const eventStats = {
    flagship: events.filter(e => e.eventType === 'Flagship').length,
    large: events.filter(e => e.eventType === 'Large').length,
    small: events.filter(e => e.eventType === 'Small').length,
    day1: events.filter(e => e.day === 1).length,
    day2: events.filter(e => e.day === 2).length,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="glass-card rounded-2xl p-8 mb-8 bg-gradient-to-r from-ubuntu-50/80 via-cosmic-50/80 to-purple-50/80 border border-white/30 animate-fade-in hover:shadow-2xl transition-all duration-500">
        <div className="flex items-center gap-4 mb-4">
          <div className="animate-float">
            <img 
              src="/circle logo.png" 
              alt="Ubuntu 2025 Logo" 
              className="w-16 h-16 object-contain drop-shadow-lg"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-bold animate-slide-up hover:scale-105 transition-transform duration-300 cursor-default mb-3">
              <span className="inline-block animate-fade-in" style={{animationDelay: '0.1s'}}>Welcome</span>{' '}
              <span className="inline-block animate-fade-in" style={{animationDelay: '0.3s'}}>to</span>{' '}
              <span className="inline-block animate-fade-in bg-gradient-to-r from-ubuntu-500 via-orange-500 to-red-500 bg-clip-text text-transparent font-extrabold animate-glow hover:animate-bounce-slow" style={{animationDelay: '0.5s'}}>Ubuntu</span>{' '}
              <span className="inline-block animate-fade-in bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent font-extrabold animate-pulse hover:animate-bounce-slow" style={{animationDelay: '0.7s'}}>2025</span>
            </h1>
            <div className="text-lg font-medium animate-slide-up mt-2 hover:scale-105 transition-all duration-300 cursor-default" style={{animationDelay: '0.9s'}}>
              <span className="inline-block animate-fade-in text-gray-700 hover:text-gray-900 transition-colors" style={{animationDelay: '1.1s'}}>Official</span>{' '}
              <span className="inline-block animate-fade-in font-bold bg-gradient-to-r from-ubuntu-500 to-orange-500 bg-clip-text text-transparent hover:from-ubuntu-600 hover:to-orange-600 transition-all duration-300 animate-glow" style={{animationDelay: '1.2s'}}>College Fest</span>{' '}
              <span className="inline-block animate-fade-in text-gray-600" style={{animationDelay: '1.3s'}}>-</span>{' '}
              <span className="inline-block animate-fade-in text-gray-700 hover:text-gray-900 transition-colors" style={{animationDelay: '1.4s'}}>Discover</span>{' '}
              <span className="inline-block animate-fade-in font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent hover:from-blue-600 hover:to-purple-600 transition-all duration-300 animate-pulse" style={{animationDelay: '1.5s'}}>Amazing Events</span>{' '}
              <span className="inline-block animate-fade-in text-gray-600" style={{animationDelay: '1.6s'}}>&</span>{' '}
              <span className="inline-block animate-fade-in font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent hover:from-purple-600 hover:to-pink-600 transition-all duration-300 animate-bounce-slow" style={{animationDelay: '1.7s'}}>Track Rankings</span>
            </div>
          </div>
        </div>

        {/* Event Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mt-6">
          <div className="text-center p-2 sm:p-0 animate-scale-in hover:scale-105 transition-transform duration-300" style={{animationDelay: '0.4s'}}>
            <div className="text-lg sm:text-2xl font-bold text-ubuntu-600 animate-fade-in">{eventStats.flagship}</div>
            <div className="text-xs sm:text-sm text-gray-600 leading-tight">Flagship Events</div>
          </div>
          <div className="text-center p-2 sm:p-0 animate-scale-in hover:scale-105 transition-transform duration-300" style={{animationDelay: '0.5s'}}>
            <div className="text-lg sm:text-2xl font-bold text-cosmic-600 animate-fade-in">{eventStats.large}</div>
            <div className="text-xs sm:text-sm text-gray-600 leading-tight">Large Events</div>
          </div>
          <div className="text-center p-2 sm:p-0 animate-scale-in hover:scale-105 transition-transform duration-300" style={{animationDelay: '0.6s'}}>
            <div className="text-lg sm:text-2xl font-bold text-purple-600 animate-fade-in">{eventStats.small}</div>
            <div className="text-xs sm:text-sm text-gray-600 leading-tight">Small Events</div>
          </div>
          <div className="text-center p-2 sm:p-0 animate-scale-in hover:scale-105 transition-transform duration-300" style={{animationDelay: '0.7s'}}>
            <div className="text-lg sm:text-2xl font-bold text-gray-700 animate-fade-in">{eventStats.day1}</div>
            <div className="text-xs sm:text-sm text-gray-600 leading-tight">Day 1 Events</div>
          </div>
          <div className="text-center p-2 sm:p-0 sm:col-span-3 lg:col-span-1 animate-scale-in hover:scale-105 transition-transform duration-300" style={{animationDelay: '0.8s'}}>
            <div className="text-lg sm:text-2xl font-bold text-gray-700 animate-fade-in">{eventStats.day2}</div>
            <div className="text-xs sm:text-sm text-gray-600 leading-tight">Day 2 Events</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 lg:gap-8">
        {/* Events Section */}
        <div className="xl:col-span-3">
          {/* Quick Search & Filter Toggle */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6 animate-fade-in" style={{animationDelay: '1s'}}>
            <div className="flex-1 relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-ubuntu-500 transition-colors" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search events..."
                className="w-full pl-10 pr-4 py-3 glass-card border border-white/20 rounded-lg focus:ring-2 focus:ring-ubuntu-500 focus:border-transparent transition-all duration-300 hover:shadow-lg"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-6 py-3 cosmic-gradient text-white rounded-lg font-medium hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <Filter className="w-5 h-5 relative z-10" />
              <span className="relative z-10">Filters</span>
            </button>
          </div>

          {/* Filters */}
          {showFilters && (
            <EventFilters
              selectedType={selectedType}
              selectedDay={selectedDay}
              selectedCategory={selectedCategory}
              searchTerm={searchTerm}
              onTypeChange={setSelectedType}
              onDayChange={setSelectedDay}
              onCategoryChange={setSelectedCategory}
              onSearchChange={setSearchTerm}
            />
          )}

          {/* Mobile Leaderboard - Shows before events on mobile */}
          <div className="xl:hidden mb-8">
            <Leaderboard />
          </div>

          {/* Events Grid */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-800">
                Events {filteredEvents.length !== events.length && `(${filteredEvents.length} of ${events.length})`}
              </h2>
              {filteredEvents.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  <span>Showing {filteredEvents.length} events</span>
                </div>
              )}
            </div>

            {filteredEvents.length === 0 ? (
              <div className="glass-card rounded-xl p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">No events found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Leaderboard Sidebar - Hidden on mobile */}
        <div className="xl:col-span-1 hidden xl:block">
          <Leaderboard />
        </div>
      </div>
    </div>
  );
};
