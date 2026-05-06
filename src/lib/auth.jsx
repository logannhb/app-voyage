// Fichier séparé de App.jsx pour éviter l'erreur Vite Fast Refresh
// "mixing component and non-component exports"

import { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from './supabase';

export const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

function Loader() {
  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#070d1a',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 32, marginBottom: 12 }}>✈️</div>
        <p style={{ color: 'rgba(255,255,255,.4)', fontSize: 13 }}>
          Chargement…
        </p>
      </div>
    </div>
  );
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined = loading

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data: { session } }) => setSession(session));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  if (session === undefined) return <Loader />;
  return (
    <AuthCtx.Provider value={{ session, user: session?.user }}>
      {children}
    </AuthCtx.Provider>
  );
}
