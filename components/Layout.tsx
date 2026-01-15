
import React from 'react';
import { LayoutDashboard, Users, Link as LinkIcon, LogOut, GraduationCap, ChevronRight, Menu } from 'lucide-react';
import { ViewType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  userEmail: string;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, userEmail }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  const navItems = [
    { id: ViewType.DASHBOARD, label: 'Panel Principal', icon: LayoutDashboard },
    { id: ViewType.STUDENTS, label: 'Legajos Estudiantiles', icon: Users },
    { id: ViewType.INTEGRATION, label: 'Ecosistema Google', icon: LinkIcon },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 bg-white border-r border-slate-200 flex flex-col`}
      >
        <div className="p-4 flex items-center gap-3 border-b border-slate-100">
          <div className="bg-indigo-600 p-2 rounded-lg text-white">
            <GraduationCap size={24} />
          </div>
          {isSidebarOpen && <span className="font-bold text-lg text-slate-800 tracking-tight">EduGestión</span>}
        </div>

        <nav className="flex-1 mt-6 px-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${
                activeView === item.id 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <item.icon size={22} />
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          {isSidebarOpen ? (
            <div className="flex items-center gap-3 mb-4">
              <img src="https://picsum.photos/seed/teacher/40/40" className="w-10 h-10 rounded-full border border-slate-200" alt="Avatar" />
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-semibold text-slate-800 truncate">Docente Principal</span>
                <span className="text-xs text-slate-500 truncate">{userEmail}</span>
              </div>
            </div>
          ) : (
            <img src="https://picsum.photos/seed/teacher/40/40" className="w-10 h-10 rounded-full mb-4 mx-auto" alt="Avatar" />
          )}
          <button 
            className="w-full flex items-center justify-center gap-2 p-2 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
            title="Cerrar sesión"
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="text-sm font-medium">Cerrar Sesión</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-bold text-slate-800">
              {navItems.find(i => i.id === activeView)?.label || 'Detalle del Legajo'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Dominio Verificado (@escuela.edu.ar)
            </div>
          </div>
        </header>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
