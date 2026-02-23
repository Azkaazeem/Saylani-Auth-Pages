import React, { useState, useEffect } from 'react';
import AuthCard from './components/layout/AuthCard';
import SignUpForm from './components/forms/SignUpForm';
import SignInForm from './components/forms/SignInForm';
import ForgotPasswordForm from './components/forms/ForgotPasswordForm';
import UpdatePasswordForm from './components/forms/UpdatePasswordForm'; // Imported the new form
import ThemeToggle from './components/ui/ThemeToggle';
import { supabase } from './components/lib/supabaseClient'; // Imported supabase client

function App() {
  const [currentView, setCurrentView] = useState('signup'); // 'signup', 'signin', 'forgot', 'update_password'
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // 1. Check local storage for dark mode preference
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }

    // 2. Listen for Auth changes (Specifically checking if user clicked a reset password link)
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      // If the event is PASSWORD_RECOVERY, automatically switch to the update password form
      if (event === 'PASSWORD_RECOVERY') {
        setCurrentView('update_password');
      }
    });

    // Cleanup the listener when the component unmounts
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center py-6 px-4 md:py-10 md:px-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative">
      
      <div className="absolute top-4 right-4 md:top-8 md:right-8 z-50">
        <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
      </div>

      <AuthCard isSignUpMode={currentView === 'signup'}>
        
        {currentView === 'signup' && (
          <SignUpForm onToggleMode={() => setCurrentView('signin')} />
        )}
        
        {currentView === 'signin' && (
          <SignInForm 
            onToggleMode={() => setCurrentView('signup')} 
            onForgotPassword={() => setCurrentView('forgot')} 
          />
        )}

        {currentView === 'forgot' && (
          <ForgotPasswordForm onBackToSignIn={() => setCurrentView('signin')} />
        )}

        {/* The new update password view that appears when returning from email */}
        {currentView === 'update_password' && (
          <UpdatePasswordForm onPasswordUpdated={() => setCurrentView('signin')} />
        )}

      </AuthCard>
    </div>
  );
}

export default App;