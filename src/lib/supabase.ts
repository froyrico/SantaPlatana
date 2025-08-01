import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = () => {
  return !!(supabaseUrl && supabaseAnonKey);
};

export const supabase = isSupabaseConfigured() 
  ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
      }
    })
  : null as any; // Fallback for development mode

// Helper function to handle Supabase errors
export const handleSupabaseError = (error: any) => {
  console.error('Supabase error details:', {
    message: error?.message,
    code: error?.code,
    details: error?.details,
    hint: error?.hint,
    status: error?.status
  });
  
  // Provide more user-friendly error messages
  if (error?.code === 'invalid_credentials') {
    return 'Email o contraseña incorrectos';
  }
  
  if (error?.message?.includes('Database error querying schema')) {
    return 'Error de configuración de base de datos. Por favor contacta al administrador.';
  }
  
  if (error?.message?.includes('relation') && error?.message?.includes('does not exist')) {
    return 'La base de datos no está configurada correctamente. Por favor contacta al administrador.';
  }
  
  return error?.message || 'Ha ocurrido un error inesperado';
};