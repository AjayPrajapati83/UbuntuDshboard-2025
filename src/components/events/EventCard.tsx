import React from 'react';
import { Calendar, Users, User, Trophy, Star } from 'lucide-react';
import { Event } from '../../types';
import { cn } from '../../utils/cn';

interface EventCardProps {
  event: Event;
  showDetails?: boolean;
}

export const EventCard: React.FC<EventCardProps> = ({ event, showDetails = true }) => {
  const getEventTypeColor = (type: Event['eventType']) => {
    switch (type) {
      case 'Flagship':
        return 'text-ubuntu-600 bg-ubuntu-100';
      case 'Large':
        return 'text-cosmic-600 bg-cosmic-100';
      case 'Small':
        return 'text-purple-600 bg-purple-100';
    }
  };

  const getEventTypeIcon = (type: Event['eventType']) => {
    switch (type) {
      case 'Flagship':
        return <Star className="w-4 h-4" />;
      case 'Large':
        return <Trophy className="w-4 h-4" />;
      case 'Small':
        return <Calendar className="w-4 h-4" />;
    }
  };

  return (
    <div className={cn('event-card', event.eventType.toLowerCase())}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={cn(
              'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
              getEventTypeColor(event.eventType)
            )}>
              {getEventTypeIcon(event.eventType)}
              {event.eventType}
            </span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              Day {event.day}
            </span>
          </div>
          <h3 className="font-semibold text-gray-800 text-lg mb-1">
            {event.themedEventName}
          </h3>
          <p className="text-sm text-gray-600">{event.event}</p>
        </div>
      </div>

      {/* Category */}
      <div className="mb-4">
        <span className="inline-block bg-white/60 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
          {event.category}
        </span>
      </div>

      {showDetails && (
        <>
          {/* Participation Info */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User className="w-4 h-4" />
              <span>Solo: {event.solo === 'NA' ? 'N/A' : event.solo}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className="w-4 h-4" />
              <span>Group: {event.group === 'NA' ? 'N/A' : event.group}</span>
            </div>
          </div>

          {/* Points Information */}
          <div className="border-t border-white/30 pt-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Participation</p>
                <p className="font-semibold text-gray-800">{event.participationPoints} pts</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Winner (1st)</p>
                <p className="font-semibold text-gray-800">{event.winnerPoints.first} pts</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-2">
              <div>
                <p className="text-xs text-gray-500 mb-1">2nd Place</p>
                <p className="font-medium text-gray-700">{event.winnerPoints.second} pts</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">3rd Place</p>
                <p className="font-medium text-gray-700">{event.winnerPoints.third} pts</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
