import React, { useState } from 'react';
import { Minus, AlertTriangle, CheckCircle, X, TrendingDown, Trophy, School } from 'lucide-react';
import { useSupabaseCollegeStore } from '../../store/supabaseCollegeStore';
import { cn } from '../../utils/cn';

export const PointsManagement: React.FC = () => {
  const { colleges, deductPointsFromCollege, fetchColleges } = useSupabaseCollegeStore();
  const [deductionData, setDeductionData] = useState<{
    collegeId: number | null;
    points: string;
    reason: string;
  }>({
    collegeId: null,
    points: '',
    reason: ''
  });
  const [isDeducting, setIsDeducting] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Fetch colleges on component mount
  React.useEffect(() => {
    fetchColleges();
  }, [fetchColleges]);

  // Auto-hide notification after 5 seconds
  React.useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleDeductPoints = async () => {
    if (!deductionData.collegeId || !deductionData.points || !deductionData.reason.trim()) {
      setNotification({ type: 'error', message: 'Please fill in all fields' });
      return;
    }

    const pointsToDeduct = parseInt(deductionData.points);
    if (isNaN(pointsToDeduct) || pointsToDeduct <= 0) {
      setNotification({ type: 'error', message: 'Please enter a valid positive number for points' });
      return;
    }

    const college = colleges.find(c => Number(c.id) === deductionData.collegeId);
    if (!college) {
      setNotification({ type: 'error', message: 'College not found' });
      return;
    }

    setIsDeducting(true);
    const success = await deductPointsFromCollege(deductionData.collegeId, pointsToDeduct, deductionData.reason.trim());
    
    if (success) {
      setNotification({ 
        type: 'success', 
        message: `Successfully deducted ${pointsToDeduct} points from ${college.name}` 
      });
      setDeductionData({ collegeId: null, points: '', reason: '' });
    } else {
      setNotification({ type: 'error', message: 'Failed to deduct points. Please try again.' });
    }
    
    setIsDeducting(false);
    setShowConfirmDialog(false);
  };

  const openConfirmDialog = () => {
    if (!deductionData.collegeId || !deductionData.points || !deductionData.reason.trim()) {
      setNotification({ type: 'error', message: 'Please fill in all fields before confirming' });
      return;
    }

    const pointsToDeduct = parseInt(deductionData.points);
    if (isNaN(pointsToDeduct) || pointsToDeduct <= 0) {
      setNotification({ type: 'error', message: 'Please enter a valid positive number for points' });
      return;
    }

    setShowConfirmDialog(true);
  };

  const selectedCollege = colleges.find(c => Number(c.id) === deductionData.collegeId);
  const pointsToDeduct = parseInt(deductionData.points) || 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
          <TrendingDown className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Points Management</h2>
          <p className="text-sm text-gray-600">Deduct points from colleges for rule violations or disqualifications</p>
        </div>
      </div>

      {/* Notification */}
      {notification && (
        <div className={cn(
          "flex items-center gap-3 p-4 rounded-lg border",
          notification.type === 'success' 
            ? "bg-green-50 border-green-200 text-green-800" 
            : "bg-red-50 border-red-200 text-red-800"
        )}>
          {notification.type === 'success' ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <AlertTriangle className="w-5 h-5" />
          )}
          <span className="flex-1">{notification.message}</span>
          <button
            onClick={() => setNotification(null)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Points Deduction Form */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Deduct Points</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select College
            </label>
            <select
              value={deductionData.collegeId || ''}
              onChange={(e) => setDeductionData(prev => ({ 
                ...prev, 
                collegeId: e.target.value ? Number(e.target.value) : null 
              }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors"
              disabled={isDeducting}
            >
              <option value="">Choose a college...</option>
              {colleges.map((college) => (
                <option key={college.id} value={college.id}>
                  {college.name} ({college.totalPoints} points)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Points to Deduct
            </label>
            <input
              type="number"
              min="1"
              value={deductionData.points}
              onChange={(e) => setDeductionData(prev => ({ ...prev, points: e.target.value }))}
              placeholder="Enter points to deduct"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors"
              disabled={isDeducting}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason for Deduction
            </label>
            <textarea
              value={deductionData.reason}
              onChange={(e) => setDeductionData(prev => ({ ...prev, reason: e.target.value }))}
              placeholder="Enter reason for point deduction (e.g., Disqualified for misconduct, Rule violation, etc.)"
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-colors resize-none"
              disabled={isDeducting}
            />
          </div>

          <button
            onClick={openConfirmDialog}
            disabled={isDeducting || !deductionData.collegeId || !deductionData.points || !deductionData.reason.trim()}
            className={cn(
              "w-full px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2",
              isDeducting || !deductionData.collegeId || !deductionData.points || !deductionData.reason.trim()
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-red-500 text-white hover:bg-red-600 hover-lift"
            )}
          >
            <Minus className="w-5 h-5" />
            Deduct Points
          </button>
        </div>
      </div>

      {/* Current College Standings */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Current College Standings ({colleges.length})
        </h3>
        
        {colleges.length === 0 ? (
          <div className="text-center py-12">
            <School className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium">No colleges found</p>
            <p className="text-gray-400 text-sm">Add colleges first to manage their points</p>
          </div>
        ) : (
          <div className="space-y-3">
            {colleges
              .sort((a, b) => b.totalPoints - a.totalPoints)
              .map((college, index) => (
              <div
                key={college.id}
                className="flex items-center justify-between p-4 bg-white/60 rounded-lg border border-white/30 hover:bg-white/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white",
                    index === 0 ? "bg-yellow-500" :
                    index === 1 ? "bg-gray-400" :
                    index === 2 ? "bg-orange-500" :
                    "bg-blue-500"
                  )}>
                    {index + 1}
                  </div>
                  <div className="w-10 h-10 bg-ubuntu-100 rounded-lg flex items-center justify-center">
                    <School className="w-5 h-5 text-ubuntu-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{college.name}</h4>
                    <p className="text-sm text-gray-600">
                      {college.events?.length || 0} events participated
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-yellow-500" />
                    <span className="text-xl font-bold text-gray-800">
                      {college.totalPoints.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">Total Points</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && selectedCollege && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Confirm Point Deduction</h3>
                <p className="text-sm text-gray-600">This action cannot be undone</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">College:</span>
                <span className="text-sm font-medium text-gray-800">{selectedCollege.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Current Points:</span>
                <span className="text-sm font-medium text-gray-800">{selectedCollege.totalPoints.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Points to Deduct:</span>
                <span className="text-sm font-medium text-red-600">-{pointsToDeduct.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="text-sm font-medium text-gray-800">New Total:</span>
                <span className="text-sm font-bold text-gray-800">
                  {Math.max(0, selectedCollege.totalPoints - pointsToDeduct).toLocaleString()}
                </span>
              </div>
              <div className="pt-2">
                <span className="text-sm text-gray-600">Reason:</span>
                <p className="text-sm font-medium text-gray-800 mt-1">{deductionData.reason}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmDialog(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                disabled={isDeducting}
              >
                Cancel
              </button>
              <button
                onClick={handleDeductPoints}
                disabled={isDeducting}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isDeducting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Minus className="w-4 h-4" />
                )}
                {isDeducting ? 'Deducting...' : 'Confirm Deduction'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
