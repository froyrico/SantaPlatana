/*
  # Create Admin User in Supabase Auth

  1. Authentication Setup
    - Creates admin user in auth.users table
    - Sets up proper authentication credentials
    - Links with admin_users table

  2. Security
    - Ensures proper user creation
    - Links authentication with admin permissions
*/

-- Insert admin user into auth.users (this simulates the signup process)
-- Note: In a real environment, you would use Supabase dashboard or auth.signup()
-- This is a workaround for development

-- First, let's make sure we have the auth schema functions available
-- We'll create a function to safely insert the admin user

DO $$
DECLARE
    admin_user_id uuid;
BEGIN
    -- Generate a consistent UUID for the admin user
    admin_user_id := '550e8400-e29b-41d4-a716-446655440000';
    
    -- Insert into auth.users if not exists
    INSERT INTO auth.users (
        id,
        instance_id,
        email,
        encrypted_password,
        email_confirmed_at,
        created_at,
        updated_at,
        role,
        aud,
        confirmation_token,
        email_change_token_new,
        recovery_token
    )
    SELECT 
        admin_user_id,
        '00000000-0000-0000-0000-000000000000',
        'admin@santaplatana.mx',
        crypt('SantaPlatana2024!', gen_salt('bf')),
        now(),
        now(),
        now(),
        'authenticated',
        'authenticated',
        '',
        '',
        ''
    WHERE NOT EXISTS (
        SELECT 1 FROM auth.users WHERE email = 'admin@santaplatana.mx'
    );

    -- Insert into admin_users table
    INSERT INTO admin_users (id, username, role)
    SELECT admin_user_id, 'admin', 'super_admin'
    WHERE NOT EXISTS (
        SELECT 1 FROM admin_users WHERE id = admin_user_id
    );

EXCEPTION WHEN OTHERS THEN
    -- If direct auth.users insertion fails, we'll create a note for manual setup
    RAISE NOTICE 'Could not create auth user directly. Please create user manually in Supabase dashboard with email: admin@santaplatana.mx and password: SantaPlatana2024!';
END $$;