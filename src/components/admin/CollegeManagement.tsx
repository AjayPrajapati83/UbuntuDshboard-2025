import React, { useState } from 'react';
import { Plus, Trash2, School, AlertTriangle, CheckCircle, X } from 'lucide-react';
import { useSupabaseCollegeStore } from '../../store/supabaseCollegeStore';
import { cn } from '../../utils/cn';

export const CollegeManagement: React.FC = () => {
  const { colleges, addCollege, deleteCollege, fetchColleges } = useSupabaseCollegeStore();
  const [newCollegeName, setNewCollegeName] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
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

  const handleAddCollege = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newCollegeName.trim()) {
      setNotification({ type: 'error', message: 'Please enter a college name' });
      return;
    }

    // Check if college already exists
    const exists = colleges.some(college => 
      college.name.toLowerCase() === newCollegeName.trim().toLowerCase()
    );

    if (exists) {
      setNotification({ type: 'error', message: 'College with this name already exists' });
      return;
    }

    setIsAdding(true);
    const success = await addCollege(newCollegeName.trim());
    
    if (success) {
      setNotification({ type: 'success', message: `Successfully added ${newCollegeName.trim()}` });
      setNewCollegeName('');
    } else {
      setNotification({ type: 'error', message: 'Failed to add college. Please try again.' });
    }
    
    setIsAdding(false);
  };

  const handleDeleteCollege = async (collegeId: number, collegeName: string) => {
    const success = await deleteCollege(collegeId);
    
    if (success) {
      setNotification({ type: 'success', message: `Successfully deleted ${collegeName}` });
    } else {
      setNotification({ type: 'error', message: 'Failed to delete college. Please try again.' });
    }
    
    setDeleteConfirm(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-ubuntu-500 to-cosmic-500 rounded-lg flex items-center justify-center">
          <School className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Manage Colleges</h2>
          <p className="text-sm text-gray-600">Add new colleges or remove existing ones</p>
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

      {/* Add New College Form */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New College</h3>
        <form onSubmit={handleAddCollege} className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={newCollegeName}
              onChange={(e) => setNewCollegeName(e.target.value)}
              placeholder="Enter college name (e.g., Delhi University)"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ubuntu-500 focus:border-transparent transition-colors"
              disabled={isAdding}
            />
          </div>
          <button
            type="submit"
            disabled={isAdding || !newCollegeName.trim()}
            className={cn(
              "px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2",
              isAdding || !newCollegeName.trim()
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-ubuntu-500 text-white hover:bg-ubuntu-600 hover-lift"
            )}
          >
            {isAdding ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Plus className="w-5 h-5" />
            )}
            {isAdding ? 'Adding...' : 'Add College'}
          </button>
        </form>
      </div>

      {/* Colleges List */}
      <div className="glass-card rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Current Colleges ({colleges.length})
        </h3>
        
        {colleges.length === 0 ? (
          <div className="text-center py-12">
            <School className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium">No colleges found</p>
            <p className="text-gray-400 text-sm">Add your first college using the form above</p>
          </div>
        ) : (
          <div className="space-y-3">
            {colleges.map((college) => (
              <div
                key={college.id}
                className="flex items-center justify-between p-4 bg-white/60 rounded-lg border border-white/30 hover:bg-white/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-ubuntu-100 rounded-lg flex items-center justify-center">
                    <School className="w-5 h-5 text-ubuntu-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">{college.name}</h4>
                    <p className="text-sm text-gray-600">
                      {college.totalPoints} points • {college.events?.length || 0} events participated
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {deleteConfirm === Number(college.id) ? (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-red-600 font-medium">Confirm delete?</span>
                      <button
                        onClick={() => handleDeleteCollege(Number(college.id), college.name)}
                        className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition-colors"
                      >
                        Yes, Delete
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(null)}
                        className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm hover:bg-gray-400 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setDeleteConfirm(Number(college.id))}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete college"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
