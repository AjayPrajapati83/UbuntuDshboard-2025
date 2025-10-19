import React, { useState } from 'react';
import { Settings, BarChart3, Calendar, Users, Trophy, Award, TrendingDown } from 'lucide-react';
import { events } from '../../data/events';
import { useSupabaseCollegeStore } from '../../store/supabaseCollegeStore';
import { PointsAwardForm } from '../admin/PointsAwardForm';
import { CollegeManagement } from '../admin/CollegeManagement';
import { PointsManagement } from '../admin/PointsManagement';
import { Leaderboard } from '../leaderboard/Leaderboard';
import { EventCard } from '../events/EventCard';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'award-points' | 'manage-colleges' | 'points-management' | 'events' | 'leaderboard'>('overview');
  const { colleges, fetchColleges } = useSupabaseCollegeStore();

  // Fetch colleges on component mount
  React.useEffect(() => {
    fetchColleges();
  }, [fetchColleges]);

  const stats = {
    totalEvents: events.length,
    totalColleges: colleges.length,
    totalParticipations: colleges.reduce((sum, college) => sum + college.events.length, 0),
    totalPointsAwarded: colleges.reduce((sum, college) => sum + college.totalPoints, 0),
    flagshipEvents: events.filter(e => e.eventType === 'Flagship').length,
    largeEvents: events.filter(e => e.eventType === 'Large').length,
    smallEvents: events.filter(e => e.eventType === 'Small').length,
  };

  const recentActivity = colleges
    .flatMap(college => 
      college.events.map(event => ({
        ...event,
        collegeName: college.name,
        collegeId: college.id
      }))
    )
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'award-points', label: 'Award Points', icon: Award },
    { id: 'manage-colleges', label: 'Manage Colleges', icon: Users },
    { id: 'points-management', label: 'Points Management', icon: TrendingDown },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="glass-card rounded-2xl p-8 mb-8 bg-gradient-to-r from-ubuntu-50/80 via-cosmic-50/80 to-purple-50/80 border border-white/30 animate-fade-in hover:shadow-2xl transition-all duration-500">
        <div className="flex items-center gap-4">
          <div className="animate-float">
            <img 
              src="/circle logo.png" 
              alt="Ubuntu 2025 Logo" 
              className="w-16 h-16 object-contain drop-shadow-lg"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-3 animate-slide-up hover:scale-105 transition-transform duration-300 cursor-default">
              <span className="inline-block animate-fade-in bg-gradient-to-r from-ubuntu-500 via-orange-500 to-red-500 bg-clip-text text-transparent font-extrabold animate-glow hover:animate-bounce-slow" style={{animationDelay: '0.1s'}}>Ubuntu</span>{' '}
              <span className="inline-block animate-fade-in bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 bg-clip-text text-transparent font-extrabold animate-pulse hover:animate-bounce-slow" style={{animationDelay: '0.3s'}}>2025</span>
              <span className="inline-block ml-3 animate-fade-in" style={{animationDelay: '0.5s'}}>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg animate-pulse hover:shadow-xl hover:scale-110 transition-all duration-300">
                  Admin
                </span>
              </span>
            </h1>
            <div className="text-lg font-medium animate-slide-up hover:scale-105 transition-all duration-300 cursor-default" style={{animationDelay: '0.7s'}}>
              <span className="inline-block animate-fade-in text-gray-700 hover:text-gray-900 transition-colors" style={{animationDelay: '0.9s'}}>Official</span>{' '}
              <span className="inline-block animate-fade-in font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent hover:from-red-600 hover:to-pink-600 transition-all duration-300 animate-glow" style={{animationDelay: '1.0s'}}>Admin Dashboard</span>{' '}
              <span className="inline-block animate-fade-in text-gray-600" style={{animationDelay: '1.1s'}}>-</span>{' '}
              <span className="inline-block animate-fade-in font-bold bg-gradient-to-r from-ubuntu-500 to-orange-500 bg-clip-text text-transparent hover:from-ubuntu-600 hover:to-orange-600 transition-all duration-300 animate-pulse" style={{animationDelay: '1.2s'}}>Manage Events</span>{' '}
              <span className="inline-block animate-fade-in text-gray-600" style={{animationDelay: '1.3s'}}>&</span>{' '}
              <span className="inline-block animate-fade-in font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent hover:from-blue-600 hover:to-purple-600 transition-all duration-300 animate-bounce-slow" style={{animationDelay: '1.4s'}}>Track Performance</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="glass-card rounded-xl p-2 mb-8 animate-scale-in" style={{animationDelay: '0.4s'}}>
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-300 relative overflow-hidden group animate-fade-in hover:scale-105 ${
                  activeTab === tab.id
                    ? 'bg-ubuntu-500 text-white shadow-xl'
                    : 'text-gray-600 hover:bg-white/60 hover:shadow-lg'
                }`}
                style={{animationDelay: `${0.6 + index * 0.1}s`}}
              >
                {activeTab === tab.id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                )}
                <Icon className="w-5 h-5 relative z-10" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card rounded-xl p-6 animate-scale-in hover:scale-105 hover:shadow-xl transition-all duration-300" style={{animationDelay: '1.2s'}}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-ubuntu-100 rounded-lg flex items-center justify-center animate-float">
                  <Calendar className="w-6 h-6 text-ubuntu-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800 animate-fade-in">{stats.totalEvents}</p>
                  <p className="text-sm text-gray-600">Total Events</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-xl p-6 animate-scale-in hover:scale-105 hover:shadow-xl transition-all duration-300" style={{animationDelay: '1.3s'}}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-cosmic-100 rounded-lg flex items-center justify-center animate-float" style={{animationDelay: '0.5s'}}>
                  <Users className="w-6 h-6 text-cosmic-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800 animate-fade-in">{stats.totalColleges}</p>
                  <p className="text-sm text-gray-600">Colleges</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-xl p-6 animate-scale-in hover:scale-105 hover:shadow-xl transition-all duration-300" style={{animationDelay: '1.4s'}}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center animate-float" style={{animationDelay: '1s'}}>
                  <Trophy className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800 animate-fade-in">{stats.totalParticipations}</p>
                  <p className="text-sm text-gray-600">Participations</p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-xl p-6 animate-scale-in hover:scale-105 hover:shadow-xl transition-all duration-300" style={{animationDelay: '1.5s'}}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center animate-float" style={{animationDelay: '1.5s'}}>
                  <Award className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800 animate-fade-in">{stats.totalPointsAwarded.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Points Awarded</p>
                </div>
              </div>
            </div>
          </div>

          {/* Event Type Breakdown */}
          <div className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Event Distribution</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-ubuntu-50 rounded-lg">
                <div className="text-3xl font-bold text-ubuntu-600 mb-2">{stats.flagshipEvents}</div>
                <div className="text-sm text-gray-600">Flagship Events</div>
                <div className="text-xs text-gray-500 mt-1">250 participation points</div>
              </div>
              <div className="text-center p-4 bg-cosmic-50 rounded-lg">
                <div className="text-3xl font-bold text-cosmic-600 mb-2">{stats.largeEvents}</div>
                <div className="text-sm text-gray-600">Large Events</div>
                <div className="text-xs text-gray-500 mt-1">150 participation points</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">{stats.smallEvents}</div>
                <div className="text-sm text-gray-600">Small Events</div>
                <div className="text-xs text-gray-500 mt-1">50 participation points</div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-card rounded-xl p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Activity</h2>
            {recentActivity.length === 0 ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500">No activity yet</p>
                <p className="text-gray-400 text-sm">Points awarded will appear here</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.position === '1st' ? 'bg-yellow-500' :
                        activity.position === '2nd' ? 'bg-gray-400' :
                        activity.position === '3rd' ? 'bg-orange-500' :
                        'bg-blue-500'
                      }`} />
                      <div>
                        <p className="font-medium text-gray-800">{activity.collegeName}</p>
                        <p className="text-sm text-gray-600">
                          {activity.eventName} • {activity.position === 'participant' ? 'Participated' : `${activity.position} Place`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-800">+{activity.points}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'award-points' && (
        <div className="max-w-2xl mx-auto">
          <PointsAwardForm />
        </div>
      )}

      {activeTab === 'manage-colleges' && (
        <div className="max-w-4xl mx-auto">
          <CollegeManagement />
        </div>
      )}

      {activeTab === 'points-management' && (
        <div className="max-w-4xl mx-auto">
          <PointsManagement />
        </div>
      )}

      {activeTab === 'events' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-gray-800">All Events ({events.length})</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      )}

      {activeTab === 'leaderboard' && <Leaderboard />}
    </div>
  );
};
