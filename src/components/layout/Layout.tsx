import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar />
      
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer entfernt - wird jetzt von den Pages selbst gesteuert */}
    </div>
  );
}