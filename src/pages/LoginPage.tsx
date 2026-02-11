import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';
// Importiere den Toggle (Pfad ggf. anpassen)
import { ThemeToggle } from '../components/shared/ThemeToggle'; 

export default function LoginPage() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(password);
    
    if (success) {
      navigate(from, { replace: true }); 
    } else {
      setError(true);
    }
  };

  return (
    // BG: Hell im Lightmode (stone-50), Dunkel im Darkmode (stone-950)
    <div className="min-h-screen flex items-center justify-center bg-stone-50 dark:bg-stone-950 text-foreground p-4 transition-colors duration-500 relative">
      
      {/* Theme Toggle oben rechts */}
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          {/* Logo Farbe passt sich an */}
          <h1 className="font-serif text-4xl text-stone-900 dark:text-stone-100 tracking-tight">Alfiera</h1>
          <p className="mt-2 text-sm text-stone-500 dark:text-stone-400 uppercase tracking-widest">Exclusive Preview</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-stone-400" />
            </div>
            <input
              type="password"
              required
              className="appearance-none rounded-md relative block w-full px-3 py-3 pl-10 
              border border-stone-300 dark:border-stone-800 
              bg-white dark:bg-stone-900 
              placeholder-stone-400 dark:placeholder-stone-500 
              text-stone-900 dark:text-stone-200 
              focus:outline-none focus:ring-1 focus:ring-secondary focus:border-secondary 
              sm:text-sm transition-all shadow-sm"
              placeholder="Access Code"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
            />
          </div>

          {error && (
            <p className="text-red-600 dark:text-red-500 text-sm animate-pulse">Zugang verweigert. Bitte Code prüfen.</p>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md 
              text-white bg-stone-900 hover:bg-stone-800 
              dark:text-stone-900 dark:bg-stone-100 dark:hover:bg-white 
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-stone-500 transition-colors shadow-lg"
            >
              Enter Experience
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}