import React, { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import { useSupabaseCollegeStore } from './store/supabaseCollegeStore';
import { LoginForm } from './components/auth/LoginForm';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';

function App() {
  const { isAuthenticated, user } = useAuthStore();
  const { fetchColleges } = useSupabaseCollegeStore();

  // Initialize colleges from Supabase on app start
  useEffect(() => {
    fetchColleges();
  }, [fetchColleges]);

  if (!isAuthenticated) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-purple-50 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{
               backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23e95420' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
               backgroundSize: '60px 60px'
             }}>
        </div>
      </div>
      
      <div className="relative z-10">
        <Header />
        <main>
          {user?.role === 'admin' ? <AdminDashboard /> : <UserDashboard />}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
