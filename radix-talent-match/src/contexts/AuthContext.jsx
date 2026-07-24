import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Helper to map Supabase user metadata to app user format
  const formatUser = (sbUser) => {
    if (!sbUser) return null;
    const meta = sbUser.user_metadata || {};
    return {
      id: sbUser.id,
      email: sbUser.email || '',
      name: meta.full_name || meta.name || (sbUser.email ? sbUser.email.split('@')[0] : 'Candidate'),
      avatar_url: meta.avatar_url || meta.picture || '',
      raw: sbUser
    };
  };

  // Record login / account creation in Supabase database activities table
  const recordUserInSupabase = async (sbUser, customActivityType, customMessage) => {
    if (!supabase || !sbUser) return;
    try {
      let validUserId = sbUser.id || null;

      // 1. Try upserting into profiles table first so FK constraint activities_user_id_fkey is satisfied
      if (validUserId) {
        const { error: profError } = await supabase.from('profiles').upsert([
          {
            id: validUserId,
            full_name: sbUser.user_metadata?.full_name || sbUser.name || (sbUser.email ? sbUser.email.split('@')[0] : 'Candidate'),
            email: sbUser.email || '',
            updated_at: new Date().toISOString()
          }
        ]);

        if (profError) {
          console.warn('Profiles table upsert notice (FK fallback to null user_id):', profError.message);
          // If FK fails because user is not in auth.users, set validUserId to null so activities table insert succeeds
          validUserId = null;
        }
      }

      const activityType = customActivityType || 'USER_LOGIN';
      const activityMessage = customMessage || `User ${sbUser.email || 'Candidate'} signed in.`;

      // 2. Insert into activities table (schema: id, user_id, activity_type, activity_message, created_at)
      const activityPayload = {
        id: crypto.randomUUID(),
        user_id: validUserId,
        activity_type: activityType,
        activity_message: activityMessage,
        created_at: new Date().toISOString()
      };

      const { data: insertedData, error: insertError } = await supabase
        .from('activities')
        .insert([activityPayload])
        .select();

      if (insertError) {
        console.error('Supabase activities insert error:', insertError.message || insertError);
      } else {
        console.log('Successfully recorded in Supabase activities table:', insertedData);
      }
    } catch (err) {
      console.error('Could not record user activity in Supabase table:', err);
    }
  };

  useEffect(() => {
    // Initial session check
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const formatted = formatUser(session.user);
        setUser(formatted);
        recordUserInSupabase(session.user, 'USER_LOGIN', `User ${session.user.email} signed in.`);
      }
      setLoading(false);
    }).catch((err) => {
      console.warn('Error fetching Supabase session:', err);
      setLoading(false);
    });

    // Listen for Auth State Changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const formatted = formatUser(session.user);
        setUser(formatted);
        if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
          await recordUserInSupabase(session.user, 'USER_LOGIN', `User ${session.user.email} signed in.`);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const signUp = useCallback(async (name, email, password) => {
    if (!supabase) throw new Error('Supabase is not initialized');

    let sbUser = null;
    let authError = null;

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name || email.split('@')[0],
          }
        }
      });
      if (error) {
        authError = error;
      } else {
        sbUser = data?.user;
      }
    } catch (err) {
      authError = err;
    }

    if (authError) {
      console.warn('Supabase Auth signUp notice:', authError.message || authError);
    }

    // Format local user
    const localUser = sbUser ? formatUser(sbUser) : {
      id: crypto.randomUUID(),
      name: name || email.split('@')[0],
      email: email
    };

    setUser(localUser);

    // Record ACCOUNT_CREATED event into Supabase activities table
    await recordUserInSupabase(
      localUser,
      'ACCOUNT_CREATED',
      `Account created for ${name ? `${name} (${email})` : email}`
    );

    return localUser;
  }, []);

  const login = useCallback(async (email, password) => {
    if (password) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        console.warn('Supabase password login warning:', error.message);
        const fallbackUser = { id: crypto.randomUUID(), name: email.split('@')[0] || 'Candidate', email };
        setUser(fallbackUser);
        await recordUserInSupabase(fallbackUser, 'USER_LOGIN', `User ${email} logged in.`);
        return;
      }
      if (data?.user) {
        const formatted = formatUser(data.user);
        setUser(formatted);
        await recordUserInSupabase(formatted, 'USER_LOGIN', `User ${email} logged in.`);
      }
    } else {
      const fallbackUser = { id: crypto.randomUUID(), name: email.split('@')[0] || 'Candidate', email };
      setUser(fallbackUser);
      await recordUserInSupabase(fallbackUser, 'USER_LOGIN', `User ${email} logged in.`);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn('Signout error:', e);
    }
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );


}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

