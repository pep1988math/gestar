
import React, { useState } from 'react';
import { ChevronLeft, Calendar, User, BookOpen, AlertCircle, Sparkles, Send, Download, Lightbulb, CheckCircle2, FileWarning, Printer, School, X, ClipboardList } from 'lucide-react';
import { Student, Observation } from '../types';
import { generateStudentSummary } from '../services/geminiService';

interface StudentDetailProps {
  student: Student;
  observations: Observation[];
  onBack: () => void;
}

const StudentDetail: React.FC<StudentDetailProps> = ({ student, observations: initialObservations, onBack }) => {
  const [observations, setObservations] = useState<Observation[]>(initialObservations);
  const [analysis, setAnalysis] = useState<{summary: string, recommendations: string[]} | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [newObservation, setNewObservation] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'academic' | 'behavior' | 'attendance' | 'medical'>('academic');
  const [showPrintPreview, setShowPrintPreview] = useState(false);

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    const result = await generateStudentSummary(student, observations);
    setAnalysis(result);
    setIsGenerating(false);
  };

  const handleAddObservation = () => {
    if (!newObservation.trim()) return;
    const newObs: Observation = {
      id: `local-${Date.now()}`,
      studentId: student.id,
      date: new Date().toISOString().split('T')[0],
      teacher: "Docente en Sesión",
      category: selectedCategory,
      content: newObservation,
      sentiment: 'neutral'
    };
    setObservations([newObs, ...observations]);
    setNewObservation('');
  };

  const PrintPreview = () => (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-0 md:p-8 no-print-modal">
      <div className="bg-white w-full max-w-4xl h-full md:h-auto md:max-h-[95vh] overflow-y-auto shadow-2xl relative font-serif text-slate-900 print:shadow-none print:max-h-none print:overflow-visible">
        <div className="sticky top-0 bg-white/90 backdrop-blur border-b border-slate-100 p-4 flex justify-between items-center no-print">
          <div className="flex items-center gap-2 text-slate-600 font-sans">
            <Printer size={18} />
            <span className="font-bold text-sm">Previsualización de Informe Institucional</span>
          </div>
          <button 
            onClick={() => setShowPrintPreview(false)}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-400"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-12 md:p-16">
          {/* Encabezado Institucional Oficial */}
          <div className="border-b-2 border-slate-900 pb-6 mb-8 flex justify-between items-start">
            <div className="flex gap-5 items-center">
              <div className="w-20 h-20 bg-slate-50 border-2 border-slate-900 flex items-center justify-center">
                <School size={48} className="text-slate-900" />
              </div>
              <div>
                <h1 className="text-2xl font-bold uppercase tracking-tight">COLEGIO SOWELL</h1>
                <p className="text-[10px] font-bold text-slate-600 uppercase">Provincia de Buenos Aires | Dirección de Educación de Gestión Privada</p>
                <p className="text-[11px] font-bold mt-1">CUE N°xxxxxx | DIEGEP N°xxxxxx</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold bg-slate-100 px-3 py-1 inline-block border border-slate-300">INFORME DE LEGAJO</p>
              <p className="text-[10px] text-slate-500 font-sans mt-2">Expedido el {new Date().toLocaleDateString('es-AR')}</p>
            </div>
          </div>

          {/* Datos del Estudiante */}
          <div className="grid grid-cols-3 gap-6 mb-10 bg-slate-50 p-6 border border-slate-200 rounded-sm">
            <div className="col-span-2">
              <p className="text-[9px] uppercase font-black text-slate-400 mb-1 tracking-widest">Estudiante (Apellido y Nombres)</p>
              <p className="text-xl font-bold tracking-tight">{student.lastName.toUpperCase()}, {student.firstName}</p>
            </div>
            <div className="text-right">
              <p className="text-[9px] uppercase font-black text-slate-400 mb-1 tracking-widest">Curso / División</p>
              <p className="text-xl font-bold">{student.grade}</p>
            </div>
            <div className="pt-4 border-t border-slate-200">
              <p className="text-[9px] uppercase font-black text-slate-400 mb-1 tracking-widest">DNI / Pasaporte</p>
              <p className="font-bold text-sm">{student.dni}</p>
            </div>
            <div className="pt-4 border-t border-slate-200 col-span-2">
              <p className="text-[9px] uppercase font-black text-slate-400 mb-1 tracking-widest">Correo Institucional (@sowell.edu.ar)</p>
              <p className="font-bold text-sm italic">{student.email}</p>
            </div>
          </div>

          {/* Análisis Pedagógico IA */}
          {analysis && (
            <div className="mb-10 break-inside-avoid">
              <h3 className="text-xs font-black bg-slate-900 text-white px-3 py-1.5 mb-4 inline-block tracking-tighter">SÍNTESIS DE TRAYECTORIA EDUCATIVA</h3>
              <p className="text-sm leading-relaxed text-justify italic bg-slate-50 p-4 border-l-4 border-slate-400 rounded-r shadow-sm">
                "{analysis.summary}"
              </p>
            </div>
          )}

          {/* Registro Cronológico */}
          <div className="mb-10">
            <h3 className="text-xs font-black bg-slate-900 text-white px-3 py-1.5 mb-6 inline-block tracking-tighter uppercase">Registro de Observaciones y Novedades</h3>
            <div className="space-y-6">
              {observations.map((obs) => (
                <div key={obs.id} className="border-b border-slate-100 pb-4 last:border-0 break-inside-avoid">
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${
                      obs.category === 'academic' ? 'bg-blue-50 border-blue-200 text-blue-700' :
                      obs.category === 'behavior' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                      obs.category === 'medical' ? 'bg-rose-50 border-rose-200 text-rose-700' :
                      'bg-slate-50 border-slate-200 text-slate-700'
                    }`}>
                      {obs.category}
                    </span>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                      Fecha: {obs.date} | Docente: {obs.teacher}
                    </span>
                  </div>
                  <p className="text-sm leading-snug">{obs.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Firmas y Sellos */}
          <div className="mt-24 grid grid-cols-2 gap-24 break-inside-avoid">
            <div className="text-center">
              <div className="border-t border-slate-900 w-full mb-2"></div>
              <p className="text-[9px] font-bold uppercase tracking-tighter">Firma del Personal Directivo</p>
              <p className="text-[8px] text-slate-400 font-sans mt-1">Sello de la Institución</p>
            </div>
            <div className="text-center">
              <div className="border-t border-slate-900 w-full mb-2"></div>
              <p className="text-[9px] font-bold uppercase tracking-tighter">Firma del Docente / Preceptor</p>
              <p className="text-[8px] text-slate-400 font-sans mt-1">Aclaración</p>
            </div>
          </div>
        </div>

        <div className="p-8 bg-slate-50 border-t border-slate-100 flex justify-center no-print">
          <button 
            onClick={() => window.print()}
            className="bg-indigo-600 text-white px-10 py-4 rounded-full font-bold flex items-center gap-3 hover:bg-indigo-700 transition-all shadow-xl hover:scale-105 active:scale-95"
          >
            <Printer size={22} /> Imprimir / Exportar PDF
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20">
      {showPrintPreview && <PrintPreview />}
      
      <div className="flex justify-between items-center no-print">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors"
        >
          <ChevronLeft size={20} />
          <span className="font-medium">Volver al listado</span>
        </button>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowPrintPreview(true)}
            className="flex items-center gap-2 px-6 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm"
          >
            <Printer size={18} /> Generar Informe Institucional
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 no-print">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
            <img 
              src={student.avatar} 
              className="w-24 h-24 rounded-full mx-auto border-4 border-white ring-2 ring-indigo-100 mb-4" 
              alt={student.firstName} 
            />
            <h2 className="text-xl font-bold text-slate-800">{student.lastName}, {student.firstName}</h2>
            <p className="text-slate-500 text-sm mb-4 font-mono truncate">{student.email}</p>
            
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider">
                {student.grade}
              </span>
              <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider">
                REGULAR
              </span>
            </div>

            <div className="space-y-3 text-left border-t border-slate-100 pt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 font-medium">DNI:</span>
                <span className="font-bold text-slate-800">{student.dni}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 font-medium">Alertas:</span>
                <span className="font-bold text-rose-600">Ninguna</span>
              </div>
            </div>
          </div>

          {/* AI Pedagogical Analysis */}
          <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles size={20} className="text-indigo-300" />
                <h3 className="font-bold tracking-tight">Análisis Estratégico</h3>
              </div>
              <p className="text-sm text-indigo-100 mb-6 leading-relaxed">
                Utiliza Gemini para sintetizar todas las novedades del formulario de docentes y recomendar acciones de intervención.
              </p>
              <button 
                onClick={handleGenerateAI}
                disabled={isGenerating}
                className="w-full py-3 bg-white text-indigo-900 rounded-xl font-bold transition-all flex items-center justify-center gap-2 hover:bg-indigo-50 shadow-lg"
              >
                {isGenerating ? (
                  <span className="flex items-center gap-2 animate-pulse">
                    <div className="w-4 h-4 border-2 border-indigo-900 border-t-transparent rounded-full animate-spin"></div>
                    Sintetizando Historial...
                  </span>
                ) : (
                  <>
                    <Lightbulb size={18} />
                    Analizar Trayectoria
                  </>
                )}
              </button>
            </div>
            <div className="absolute -right-6 -bottom-6 opacity-10">
              <School size={160} />
            </div>
          </div>
        </div>

        {/* Observation Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {analysis && (
            <div className="bg-white p-6 rounded-2xl border-2 border-indigo-100 animate-in fade-in slide-in-from-top-4 duration-500 shadow-sm shadow-indigo-100/50">
               <h3 className="font-bold text-indigo-900 flex items-center gap-2 mb-3">
                  <Sparkles size={18} /> Informe de Situación
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-4 font-medium italic">"{analysis.summary}"</p>
                <div className="flex flex-wrap gap-2">
                  {analysis.recommendations.map((r, i) => (
                    <div key={i} className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg border border-indigo-100 text-[10px] font-black uppercase">
                      <CheckCircle2 size={12} /> {r}
                    </div>
                  ))}
                </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <ClipboardList size={18} className="text-slate-400" />
                Historial Individual de Novedades
              </h3>
            </div>
            
            <div className="p-6 space-y-8">
              {/* Manual Entry for Quick Registration */}
              <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 shadow-inner">
                <div className="flex-1 space-y-4">
                  <div className="flex gap-2">
                    {(['academic', 'behavior', 'medical', 'attendance'] as const).map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`text-[10px] font-bold uppercase px-3 py-1.5 rounded-lg border transition-all ${
                          selectedCategory === cat 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                          : 'bg-white border-slate-200 text-slate-500 hover:border-indigo-300'
                        }`}
                      >
                        {cat === 'academic' ? 'Académico' : cat === 'behavior' ? 'Conducta' : cat === 'medical' ? 'Médico' : 'Asistencia'}
                      </button>
                    ))}
                  </div>
                  <textarea 
                    placeholder="Registrar novedad relevante para el legajo oficial..."
                    className="w-full p-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all resize-none text-sm min-h-[100px]"
                    value={newObservation}
                    onChange={(e) => setNewObservation(e.target.value)}
                  />
                  <div className="flex justify-end">
                    <button 
                      onClick={handleAddObservation}
                      className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all flex items-center gap-2 shadow-lg shadow-indigo-100 active:scale-95"
                    >
                      <Send size={16} /> Guardar Registro
                    </button>
                  </div>
                </div>
              </div>

              {/* Timeline Items */}
              <div className="space-y-6 relative">
                <div className="absolute left-[15px] top-0 bottom-0 w-0.5 bg-slate-100" />
                {observations.length > 0 ? observations.map((obs) => (
                  <div key={obs.id} className="relative pl-10 animate-in slide-in-from-left-4 duration-300">
                    <div className={`absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center ring-4 ring-white z-10 shadow-sm ${
                      obs.category === 'academic' ? 'bg-blue-500' : 
                      obs.category === 'behavior' ? 'bg-amber-500' : 
                      obs.category === 'medical' ? 'bg-rose-500' : 'bg-slate-400'
                    }`}>
                      {obs.category === 'academic' && <BookOpen size={14} className="text-white" />}
                      {obs.category === 'behavior' && <AlertCircle size={14} className="text-white" />}
                      {obs.category === 'attendance' && <Calendar size={14} className="text-white" />}
                      {obs.category === 'medical' && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-slate-100 hover:border-indigo-100 transition-all shadow-sm group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black text-slate-800 uppercase tracking-tighter bg-slate-100 px-2 py-0.5 rounded border border-slate-100">{obs.teacher}</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">{obs.date}</span>
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">{obs.content}</p>
                    </div>
                  </div>
                )) : (
                  <div className="py-12 text-center text-slate-400 font-medium">No hay registros previos en este legajo.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Estilos para impresión (PDF) */}
      <style>{`
        @media print {
          .no-print, .no-print-modal > :not(.print\\:shadow-none) { display: none !important; }
          .no-print-modal { background: white !important; padding: 0 !important; overflow: visible !important; position: static !important; }
          .font-serif { font-family: 'Georgia', 'Times New Roman', serif !important; }
          body { background: white !important; width: 100% !important; margin: 0 !important; padding: 0 !important; }
          @page { size: A4; margin: 2cm; }
          .break-inside-avoid { break-inside: avoid; }
        }
      `}</style>
    </div>
  );
};

export default StudentDetail;
