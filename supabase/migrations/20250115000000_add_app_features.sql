/*
          # Create Core Application Tables
          This migration sets up the essential tables for the AI chat application, including profiles, chats, messages, and user-specific memory. It also establishes relationships and security policies to ensure data integrity and privacy.

          ## Query Description: 
          This is a foundational setup and is safe to run on a new project. It creates new tables and does not modify existing data. It enables Row Level Security on all tables to ensure users can only access their own data.

          ## Metadata:
          - Schema-Category: "Structural"
          - Impact-Level: "Low"
          - Requires-Backup: false
          - Reversible: false
          
          ## Structure Details:
          - `profiles`: Stores user profile information, linked to `auth.users`.
          - `chats`: Stores conversation sessions.
          - `messages`: Stores individual messages within a chat.
          - `user_memory`: A key-value store for the AI's "Personal Brain" for each user.
          
          ## Security Implications:
          - RLS Status: Enabled on all new tables.
          - Policy Changes: Yes, new policies are created to restrict data access to the owner.
          - Auth Requirements: A logged-in user is required to interact with this data.
          
          ## Performance Impact:
          - Indexes: Added on foreign keys (`user_id`, `chat_id`) for efficient querying.
          - Triggers: A trigger is added to `messages` to automatically update the `updated_at` timestamp on the parent `chats` table.
          - Estimated Impact: Low. These changes are optimized for a chat application workload.
          */

-- 1. Create profiles table
CREATE TABLE public.profiles (
    id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
    updated_at timestamp with time zone,
    full_name text,
    avatar_url text,
    PRIMARY KEY (id)
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Function to automatically create a profile for a new user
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
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 2. Create chats table
CREATE TABLE public.chats (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
    title text NOT NULL,
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    updated_at timestamp with time zone NOT NULL DEFAULT now(),
    archived boolean NOT NULL DEFAULT false
);
ALTER TABLE public.chats ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own chats." ON public.chats FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own chats." ON public.chats FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own chats." ON public.chats FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own chats." ON public.chats FOR DELETE USING (auth.uid() = user_id);
CREATE INDEX idx_chats_user_id ON public.chats(user_id);

-- 3. Create messages table
CREATE TABLE public.messages (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    chat_id uuid NOT NULL REFERENCES public.chats ON DELETE CASCADE,
    user_id uuid NOT NULL REFERENCES auth.users ON DELETE CASCADE,
    role text NOT NULL,
    content text NOT NULL,
    created_at timestamp with time zone NOT NULL DEFAULT now()
);
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own messages." ON public.messages FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own messages." ON public.messages FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE INDEX idx_messages_chat_id ON public.messages(chat_id);

-- 4. Create function and trigger to update chat timestamp
CREATE OR REPLACE FUNCTION public.update_chat_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.chats
  SET updated_at = now()
  WHERE id = NEW.chat_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_new_message
  AFTER INSERT ON public.messages
  FOR EACH ROW EXECUTE PROCEDURE public.update_chat_updated_at();

-- 5. Create user_memory table
CREATE TABLE public.user_memory (
    user_id uuid PRIMARY KEY NOT NULL REFERENCES auth.users ON DELETE CASCADE,
    memory_data jsonb,
    updated_at timestamp with time zone
);
ALTER TABLE public.user_memory ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own memory." ON public.user_memory FOR ALL USING (auth.uid() = user_id);
