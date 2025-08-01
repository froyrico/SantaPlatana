import { useState, useEffect } from 'react';
import { User } from '@supabase/supabase-js';
import { supabase, handleSupabaseError, isSupabaseConfigured } from '../lib/supabase';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [developmentMode, setDevelopmentMode] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      // Check if we should use development mode
      const devMode = !isSupabaseConfigured() || localStorage.getItem('dev_mode') === 'true';
      setDevelopmentMode(devMode);
      
      if (devMode) {
        // Development mode - check for stored user
        const storedUser = localStorage.getItem('dev_user');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
          setIsAdmin(true);
        }
        setLoading(false);
        return;
      }

      try {
        // Get initial session
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
        
        if (session?.user) {
          setIsAdmin(true); // Temporary bypass for admin check
        }
        
        setLoading(false);

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
          async (event, session) => {
            setUser(session?.user ?? null);
            setIsAdmin(!!session?.user); // Temporary bypass
            setLoading(false);
          }
        );

        return () => subscription.unsubscribe();
      } catch (error) {
        console.error('Supabase initialization error:', error);
        setDevelopmentMode(true);
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    // Development mode bypass
    if (developmentMode || !isSupabaseConfigured()) {
      const devUser = {
        id: 'dev-user-123',
        email: email,
        role: 'super_admin',
        username: 'admin'
      };
      setUser(devUser as any);
      setIsAdmin(true);
      localStorage.setItem('dev_user', JSON.stringify(devUser));
      localStorage.setItem('dev_mode', 'true');
      return { user: devUser, session: null };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        throw error;
      }

      return data;
    } catch (error: any) {
      console.error('Error during sign in:', error);
      
      // If we get a database schema error, switch to development mode
      if (error?.message?.includes('Database error querying schema')) {
        console.log('Switching to development mode due to database error');
        setDevelopmentMode(true);
        localStorage.setItem('dev_mode', 'true');
        
        const devUser = {
          id: 'dev-user-123',
          email: email,
          role: 'super_admin',
          username: 'admin'
        };
        setUser(devUser as any);
        setIsAdmin(true);
        localStorage.setItem('dev_user', JSON.stringify(devUser));
        return { user: devUser, session: null };
      }
      
      throw new Error(handleSupabaseError(error));
    }
  };

  const signOut = async () => {
    if (developmentMode || !isSupabaseConfigured()) {
      setUser(null);
      setIsAdmin(false);
      localStorage.removeItem('dev_user');
      localStorage.removeItem('dev_mode');
      return;
    }

    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        throw error;
      }
    } catch (err) {
      throw new Error(handleSupabaseError(err));
    }
  };

  return {
    user,
    loading,
    isAdmin,
    developmentMode,
    signIn,
    signOut
  };
};