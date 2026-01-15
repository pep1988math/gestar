
import React, { useState } from 'react';
import { RefreshCcw, ExternalLink, Code, Database, FileType, FormInput, Copy, Check, School } from 'lucide-react';
import { INTEGRATION_STEPS } from '../constants';

const IntegrationPanel: React.FC = () => {
  const [copied, setCopied] = useState(false);
  // Link del formulario institucional configurado para el dominio sowell.edu.ar
  const formUrl = "https://docs.google.com/forms/d/e/SOWELL_OFFICIAL_FORM_ID/viewform?usp=sf_link";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(formUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center relative overflow-hidden">
        <div className="relative z-10">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mx-auto mb-4">
            <School size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Ecosistema de Gestión Sowell</h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            Centraliza la carga de datos de los docentes y sincroniza los legajos con la base maestra de Google Sheets.
          </p>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-5">
            <RefreshCcw size={120} className="animate-spin-slow" />
        </div>
      </div>

      {/* Google Forms Link Section */}
      <div className="bg-gradient-to-r from-indigo-700 to-violet-800 rounded-2xl p-8 text-white shadow-xl shadow-indigo-100">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-5">
            <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-sm border border-white/20">
              <FormInput size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold">Acceso para Docentes</h3>
              <p className="text-indigo-100 text-sm leading-relaxed max-w-sm">Comparte este enlace con el personal docente para registrar novedades, incidentes o progresos académicos.</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <div className="hidden md:flex items-center gap-2 bg-black/20 border border-white/10 rounded-xl px-4 py-2 font-mono text-[10px] text-indigo-200">
                <span className="truncate w-40">{formUrl}</span>
            </div>
            <button 
              onClick={copyToClipboard}
              className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-white text-indigo-800 rounded-xl font-black uppercase tracking-tight hover:bg-indigo-50 transition-all shadow-lg active:scale-95"
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
              {copied ? 'Link Copiado' : 'Copiar Link Formulario'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {INTEGRATION_STEPS.map((step, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 flex items-start gap-4 hover:border-indigo-300 transition-all group shadow-sm">
            <div className={`p-3 rounded-xl ${
              step.status === 'connected' || step.status === 'active' || step.status === 'ready' 
                ? 'bg-green-50 text-green-600' 
                : 'bg-amber-50 text-amber-600'
            }`}>
              {step.title === 'Google Forms' && <FormInput size={24} />}
              {step.title === 'Google Sheets' && <Database size={24} />}
              {step.title === 'Google Docs' && <FileType size={24} />}
              {step.title === 'Apps Script' && <Code size={24} />}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-slate-800 tracking-tight">{step.title}</h3>
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                  step.status === 'connected' || step.status === 'active' || step.status === 'ready' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {step.status}
                </span>
              </div>
              <p className="text-sm text-slate-500 mb-3 leading-snug">{step.description}</p>
              <button className="flex items-center gap-1 text-[10px] font-black uppercase text-indigo-600 hover:text-indigo-800 tracking-wider">
                Sincronizar ahora <ExternalLink size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default IntegrationPanel;
