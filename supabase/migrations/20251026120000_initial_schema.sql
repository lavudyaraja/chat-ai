/*
  # Initial Schema Setup
  This script sets up the core tables for the AI chat application, including profiles, chats, messages, and user-specific memory. It also enables Row Level Security (RLS) on all tables to ensure data privacy.

  ## Query Description: 
  This is a structural setup and is safe to run on a new project. It does not modify or delete any existing user data but creates the necessary foundation for the application's features. It is not easily reversible without losing all chat data, so a backup is recommended if you are running this on a database with existing, unrelated tables.
  
  ## Metadata:
  - Schema-Category: "Structural"
  - Impact-Level: "High"
  - Requires-Backup: true
  - Reversible: false
  
  ## Structure Details:
  - Creates `profiles` table to store public user data.
  - Creates `chats` table to store conversation sessions.
  - Creates `messages` table to store individual chat messages.
  - Creates `user_memory` table for the AI's personal brain feature.
  - Adds Foreign Key constraints to link tables.
  - Creates functions to handle new user profiles and chat updates.
  - Applies Row Level Security policies to all tables.
  
  ## Security Implications:
  - RLS Status: Enabled on all created tables.
  - Policy Changes: Yes, new policies are created to restrict data access to the record owner.
  - Auth Requirements: All data access is tied to the authenticated user's ID.
  
  ## Performance Impact:
  - Indexes: Adds indexes on foreign key columns (`user_id`, `chat_id`) for faster queries.
  - Triggers: Adds triggers on `auth.users` to create user profiles automatically and on `messages` to update chat timestamps.
  - Estimated Impact: Low impact on a new database. These changes are optimized for performance in a typical chat application workload.
*/

-- 1. PROFILES TABLE
-- Stores public user data, linked to auth.users
CREATE TABLE public.profiles (
  id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profiles FOR SELECT
  USING ( true );

CREATE POLICY "Users can insert their own profile."
  ON public.profiles FOR INSERT
  WITH CHECK ( auth.uid() = id );

CREATE POLICY "Users can update their own profile."
  ON public.profiles FOR UPDATE
  USING ( auth.uid() = id );

-- Function to create a profile for a new user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to call the function when a new user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- 2. CHATS TABLE
-- Stores conversation threads
CREATE TABLE public.chats (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  archived BOOLEAN NOT NULL DEFAULT FALSE
);

ALTER TABLE public.chats ENABLE ROW LEVEL SECURITY;
CREATE INDEX idx_chats_user_id ON public.chats(user_id);

CREATE POLICY "Users can view their own chats."
  ON public.chats FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create new chats."
  ON public.chats FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own chats (e.g., title, archive status)."
  ON public.chats FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own chats."
  ON public.chats FOR DELETE
  USING (auth.uid() = user_id);


-- 3. MESSAGES TABLE
-- Stores individual messages within a chat
CREATE TABLE public.messages (
  id UUID NOT NULL PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_id UUID NOT NULL REFERENCES public.chats(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE INDEX idx_messages_chat_id ON public.messages(chat_id);

CREATE POLICY "Users can view messages in their own chats."
  ON public.messages FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create messages in their own chats."
  ON public.messages FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Function to update the chat's updated_at timestamp on new message
CREATE OR REPLACE FUNCTION public.update_chat_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.chats
  SET updated_at = NOW()
  WHERE id = NEW.chat_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to call the function
CREATE TRIGGER on_new_message
  AFTER INSERT ON public.messages
  FOR EACH ROW EXECUTE FUNCTION public.update_chat_updated_at();


-- 4. USER MEMORY TABLE
-- Stores personalized data for the AI to remember
CREATE TABLE public.user_memory (
  user_id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  memory_data JSONB,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.user_memory ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own memory."
  ON public.user_memory FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own memory."
  ON public.user_memory FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own memory."
  ON public.user_memory FOR UPDATE
  USING (auth.uid() = user_id);
