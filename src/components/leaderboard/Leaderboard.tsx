import React from 'react';
import { Trophy, Medal, Award, TrendingUp, Calendar, Users } from 'lucide-react';
import { useSupabaseCollegeStore } from '../../store/supabaseCollegeStore';
import { cn } from '../../utils/cn';

export const Leaderboard: React.FC = () => {
  const { colleges, fetchColleges, subscribeToChanges, getCollegeRankings } = useSupabaseCollegeStore();
  const rankings = getCollegeRankings();

  // Fetch colleges on component mount and subscribe to changes
  React.useEffect(() => {
    fetchColleges();
    subscribeToChanges();
  }, [fetchColleges, subscribeToChanges]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-500" />;
      default:
        return <div className="w-6 h-6 flex items-center justify-center bg-gray-200 text-gray-600 rounded-full text-sm font-bold">{rank}</div>;
    }
  };

  const getRankCardClass = (rank: number) => {
    const baseClass = "leaderboard-card";
    switch (rank) {
      case 1:
        return cn(baseClass, "rank-1");
      case 2:
        return cn(baseClass, "rank-2");
      case 3:
        return cn(baseClass, "rank-3");
      default:
        return baseClass;
    }
  };

  const totalEvents = rankings.reduce((sum, college) => sum + college.events.length, 0);
  const totalPoints = rankings.reduce((sum, college) => sum + college.totalPoints, 0);

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card rounded-xl p-4">
          <div className="text-center">
            <div className="w-10 h-10 bg-ubuntu-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Users className="w-5 h-5 text-ubuntu-600" />
            </div>
            <p className="text-xl font-bold text-gray-800 mb-1">{rankings.length}</p>
            <p className="text-xs text-gray-600 font-medium">Colleges</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-4">
          <div className="text-center">
            <div className="w-10 h-10 bg-cosmic-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Calendar className="w-5 h-5 text-cosmic-600" />
            </div>
            <p className="text-xl font-bold text-gray-800 mb-1">{totalEvents}</p>
            <p className="text-xs text-gray-600 font-medium">Events</p>
          </div>
        </div>

        <div className="glass-card rounded-xl p-4">
          <div className="text-center">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-xl font-bold text-gray-800 mb-1">{totalPoints.toLocaleString()}</p>
            <p className="text-xs text-gray-600 font-medium">Points</p>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="glass-card rounded-xl p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-ubuntu-500 to-cosmic-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800">College Rankings</h2>
            <p className="text-xs sm:text-sm text-gray-600">Real-time leaderboard based on event performance</p>
          </div>
        </div>

        <div className="space-y-3">
          {rankings.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 text-lg font-medium">No rankings yet</p>
              <p className="text-gray-400 text-sm">Points will appear here as events are completed</p>
            </div>
          ) : (
            rankings.map((college, index) => {
              const rank = index + 1;
              return (
                <div key={college.id} className={getRankCardClass(rank)}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="flex-shrink-0">
                        {getRankIcon(rank)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm sm:text-lg truncate">
                          {college.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600">
                          {college.events.length} event{college.events.length !== 1 ? 's' : ''} participated
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <p className="text-lg sm:text-2xl font-bold text-gray-800">
                        {college.totalPoints.toLocaleString()}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600">points</p>
                    </div>
                  </div>

                  {/* Recent Events */}
                  {college.events.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/30">
                      <p className="text-xs text-gray-500 mb-2">Recent Events:</p>
                      <div className="flex flex-wrap gap-2">
                        {college.events.slice(-3).map((event, eventIndex) => (
                          <span
                            key={eventIndex}
                            className={cn(
                              "px-2 py-1 rounded-full text-xs font-medium",
                              event.position === '1st' && "bg-yellow-100 text-yellow-800",
                              event.position === '2nd' && "bg-gray-100 text-gray-700",
                              event.position === '3rd' && "bg-orange-100 text-orange-700",
                              event.position === 'participant' && "bg-blue-100 text-blue-700"
                            )}
                          >
                            {event.eventName.length > 20 
                              ? `${event.eventName.substring(0, 20)}...` 
                              : event.eventName
                            } ({event.position === 'participant' ? 'P' : event.position})
                          </span>
                        ))}
                        {college.events.length > 3 && (
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                            +{college.events.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
