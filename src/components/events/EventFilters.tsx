import React from 'react';
import { Filter, Calendar, Tag } from 'lucide-react';
import { Event } from '../../types';
import { getEventCategories } from '../../data/events';
import { cn } from '../../utils/cn';

interface EventFiltersProps {
  selectedType: Event['eventType'] | 'All';
  selectedDay: number | 'All';
  selectedCategory: string | 'All';
  searchTerm: string;
  onTypeChange: (type: Event['eventType'] | 'All') => void;
  onDayChange: (day: number | 'All') => void;
  onCategoryChange: (category: string | 'All') => void;
  onSearchChange: (search: string) => void;
}

export const EventFilters: React.FC<EventFiltersProps> = ({
  selectedType,
  selectedDay,
  selectedCategory,
  searchTerm,
  onTypeChange,
  onDayChange,
  onCategoryChange,
  onSearchChange,
}) => {
  const eventTypes: (Event['eventType'] | 'All')[] = ['All', 'Flagship', 'Large', 'Small'];
  const days: (number | 'All')[] = ['All', 1, 2];
  const categories = ['All', ...getEventCategories()];

  const getTypeButtonClass = (type: Event['eventType'] | 'All') => {
    const baseClass = "px-4 py-2 rounded-lg font-medium transition-all duration-200 hover-lift";
    
    if (selectedType === type) {
      switch (type) {
        case 'Flagship':
          return cn(baseClass, "bg-ubuntu-500 text-white shadow-lg");
        case 'Large':
          return cn(baseClass, "bg-cosmic-500 text-white shadow-lg");
        case 'Small':
          return cn(baseClass, "bg-purple-500 text-white shadow-lg");
        default:
          return cn(baseClass, "bg-gray-800 text-white shadow-lg");
      }
    }
    
    return cn(baseClass, "bg-white/60 text-gray-700 hover:bg-white/80");
  };

  return (
    <div className="glass-card rounded-xl p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5 text-gray-600" />
        <h2 className="text-lg font-semibold text-gray-800">Filter Events</h2>
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Events
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by event name or category..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ubuntu-500 focus:border-transparent transition-colors"
          />
        </div>

        {/* Event Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Event Type
          </label>
          <div className="flex flex-wrap gap-2">
            {eventTypes.map((type) => (
              <button
                key={type}
                onClick={() => onTypeChange(type)}
                className={getTypeButtonClass(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Day Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Calendar className="w-4 h-4 inline mr-1" />
            Day
          </label>
          <div className="flex gap-2">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => onDayChange(day)}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-all duration-200 hover-lift",
                  selectedDay === day
                    ? "bg-cosmic-500 text-white shadow-lg"
                    : "bg-white/60 text-gray-700 hover:bg-white/80"
                )}
              >
                {day === 'All' ? 'All Days' : `Day ${day}`}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            <Tag className="w-4 h-4 inline mr-1" />
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ubuntu-500 focus:border-transparent transition-colors bg-white"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
