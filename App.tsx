
import React, { useState } from 'react';
import Layout from './components/Layout';
import StudentTable from './components/StudentTable';
import StudentDetail from './components/StudentDetail';
import IntegrationPanel from './components/IntegrationPanel';
import MassLoad from './components/MassLoad';
import { ViewType, Student } from './types';
import { MOCK_STUDENTS, MOCK_OBSERVATIONS } from './constants';
import { BarChart3, Users, FileCheck, CalendarClock, UserPlus, X, Save, School, ClipboardList, Heart, GraduationCap, Phone, MapPin, Upload, Layers, ChevronRight, ChevronLeft as ChevronLeftIcon, Camera, FileUp, CheckCircle, Mail, Trash2, AlertTriangle, FileDown, FileSearch, ShieldCheck, UserCheck } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>(ViewType.DASHBOARD);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  
  const [isCreatingIndividual, setIsCreatingIndividual] = useState(false);
  const [isEditingIndividual, setIsEditingIndividual] = useState(false);
  const [isBulkEditing, setIsBulkEditing] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  
  const [bulkEditGrade, setBulkEditGrade] = useState('1º A');
  const [bulkEditIndex, setBulkEditIndex] = useState(0);

  // States for Delete Flow
  const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showBackupConfirm, setShowBackupConfirm] = useState(false);

  const initialFormState = {
    firstName: '', lastName: '', dni: '', birthDate: '', birthPlace: '', nationality: 'Argentina', address: '', phone: '', email: '', altEmail: '', grade: '1º A',
    parentName: '', parentDni: '', parentRelation: 'Madre', parentPhone: '', parentEmail: '', parentAltEmail: '', parentalStatus: '',
    hasInclusion: false, inclusionType: [] as string[], otherInclusion: '',
    responsibles: { teacher: { name: '', phone: '' }, mai: { name: '', phone: '' }, eoe: { name: '', phone: '' }, directive: { name: '', phone: '' } },
    pedagogicalAgreements: '', avatar: ''
  };

  const [newStudentForm, setNewStudentForm] = useState(initialFormState);

  const filteredBulkStudents = students.filter(s => s.grade === bulkEditGrade);

  const loadStudentIntoForm = (student: Student) => {
    // En una app real aquí buscaríamos los datos extendidos del estudiante
    setNewStudentForm({
      ...initialFormState,
      firstName: student.firstName,
      lastName: student.lastName,
      dni: student.dni,
      grade: student.grade,
      email: student.email,
      avatar: student.avatar || ''
    });
    setEditingStudentId(student.id);
  };

  const deleteStudentFinal = () => {
    if (!studentToDelete) return;
    setStudents(prev => prev.filter(s => s.id !== studentToDelete.id));
    setStudentToDelete(null);
    setShowBackupConfirm(false);
    setShowDeleteConfirm(false);
  };

  const handleBackupAndClear = () => {
    if (!studentToDelete) return;
    
    const studentObs = MOCK_OBSERVATIONS.filter(o => o.studentId === studentToDelete.id);
    const hasAttachments = false; 

    let content = `==================================================\n`;
    content += `         COLEGIO SOWELL - LEGAJO OFICIAL         \n`;
    content += `        DIEGEP N°xxxxxx | CUE N°xxxxxx          \n`;
    content += `==================================================\n\n`;
    content += `FECHA DE EXPORTACIÓN: ${new Date().toLocaleString()}\n`;
    content += `ESTUDIANTE: ${studentToDelete.lastName.toUpperCase()}, ${studentToDelete.firstName}\n`;
    content += `DNI: ${studentToDelete.dni}\n`;
    content += `CURSO: ${studentToDelete.grade}\n`;
    content += `CORREO: ${studentToDelete.email}\n`;
    content += `\n--- DATOS DE CONTACTO ---\n`;
    content += `TELÉFONO: ${newStudentForm.phone || 'No registrado'}\n`;
    content += `DIRECCIÓN: ${newStudentForm.address || 'No registrada'}\n`;
    content += `TUTOR: ${newStudentForm.parentName || 'No registrado'}\n`;
    content += `\n--- REGISTRO CRONOLÓGICO ---\n`;
    
    if (studentObs.length > 0) {
      studentObs.forEach(o => {
        content += `[${o.date}] - ${o.category.toUpperCase()}: ${o.content} (${o.teacher})\n`;
      });
    } else {
      content += `Sin observaciones registradas.\n`;
    }

    content += `\n==================================================\n`;
    if (!hasAttachments) {
      content += `AVISO: No se encontraron documentos adjuntos (DNI/Certificados) vinculados digitalmente.\n`;
    }
    content += `==================================================\n`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `LEGAJO_FINAL_${studentToDelete.lastName}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    deleteStudentFinal();
  };

  // Fix: Implemented handleMassLoadSave to process bulk student imports
  const handleMassLoadSave = (newStudents: Partial<Student>[]) => {
    const studentsToBootstrap: Student[] = newStudents.map((s, index) => ({
      id: `bulk-${Date.now()}-${index}`,
      firstName: s.firstName || '',
      lastName: s.lastName || '',
      dni: s.dni || 'Pendiente',
      grade: s.grade || '1º A',
      status: 'active',
      email: s.email || '',
      avatar: `https://picsum.photos/seed/bulk-${index}/100/100`
    }));

    setStudents(prev => [...studentsToBootstrap, ...prev]);
    setActiveView(ViewType.STUDENTS);
  };

  const handleIndividualSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const studentData: Student = {
      id: isEditingIndividual || isBulkEditing ? (editingStudentId || `ind-${Date.now()}`) : `ind-${Date.now()}`,
      firstName: newStudentForm.firstName,
      lastName: newStudentForm.lastName,
      dni: newStudentForm.dni,
      grade: newStudentForm.grade,
      status: 'active',
      email: newStudentForm.email,
      avatar: newStudentForm.avatar || `https://picsum.photos/seed/${Date.now()}/100/100`
    };

    if (isBulkEditing) {
      setStudents(prev => prev.map(s => s.id === studentData.id ? studentData : s));
      if (bulkEditIndex < filteredBulkStudents.length - 1) {
        const nextIdx = bulkEditIndex + 1;
        setBulkEditIndex(nextIdx);
        loadStudentIntoForm(filteredBulkStudents[nextIdx]);
      } else {
        setIsBulkEditing(false);
        setNewStudentForm(initialFormState);
      }
    } else if (isEditingIndividual) {
      setStudents(prev => prev.map(s => s.id === editingStudentId ? studentData : s));
      setIsEditingIndividual(false);
      setNewStudentForm(initialFormState);
    } else {
      setStudents(prev => [studentData, ...prev]);
      setIsCreatingIndividual(false);
      setNewStudentForm(initialFormState);
    }
  };

  const renderFormModal = (title: string, onCancel: () => void) => (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl h-[95vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        <div className="p-6 bg-indigo-700 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-2.5 rounded-2xl"><ClipboardList size={24} /></div>
            <div>
              <h3 className="font-bold text-xl">{title}</h3>
              <p className="text-indigo-200 text-xs font-medium">Complete todos los campos del legajo único institucional</p>
            </div>
          </div>
          <button onClick={onCancel} className="p-2 hover:bg-white/10 rounded-full transition-transform hover:rotate-90">
            <X size={28} />
          </button>
        </div>
        
        <form onSubmit={handleIndividualSave} className="flex-1 overflow-y-auto p-8 bg-slate-50/30 space-y-12 pb-24">
          {/* 1. SECCIÓN IDENTIDAD */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
             <div className="md:col-span-1 flex flex-col items-center space-y-4">
                <div className="relative group">
                  <div className="w-40 h-40 rounded-3xl border-4 border-white shadow-xl overflow-hidden bg-slate-100 flex items-center justify-center">
                    {newStudentForm.avatar ? <img src={newStudentForm.avatar} className="w-full h-full object-cover" alt="Avatar" /> : <Camera size={48} className="text-slate-300" />}
                  </div>
                  <label className="absolute -bottom-2 -right-2 p-3 bg-indigo-600 text-white rounded-2xl cursor-pointer shadow-lg hover:scale-110 transition-transform">
                    <Upload size={20} /><input type="file" accept="image/*" className="hidden" onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => setNewStudentForm(prev => ({ ...prev, avatar: reader.result as string }));
                        reader.readAsDataURL(file);
                      }
                    }} />
                  </label>
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Fotografía oficial</p>
             </div>

             <div className="md:col-span-3 space-y-6">
                <div className="flex items-center gap-3 border-b-2 border-indigo-100 pb-2">
                   <UserCheck className="text-indigo-500" size={18} />
                   <h4 className="font-black text-slate-800 uppercase text-xs tracking-widest">Información del Estudiante</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Apellido(s) *</label>
                      <input required className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none font-bold" value={newStudentForm.lastName} onChange={e => setNewStudentForm(prev => ({...prev, lastName: e.target.value}))} />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Nombre(s) *</label>
                      <input required className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none font-bold" value={newStudentForm.firstName} onChange={e => setNewStudentForm(prev => ({...prev, firstName: e.target.value}))} />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">DNI *</label>
                      <input required className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none font-bold" value={newStudentForm.dni} onChange={e => setNewStudentForm(prev => ({...prev, dni: e.target.value}))} />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Fecha de Nacimiento</label>
                      <input type="date" className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none font-bold" value={newStudentForm.birthDate} onChange={e => setNewStudentForm(prev => ({...prev, birthDate: e.target.value}))} />
                   </div>
                </div>
             </div>
          </div>

          {/* 2. CONTACTO Y UBICACIÓN */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b-2 border-slate-200 pb-2">
              <MapPin className="text-slate-400" size={18} />
              <h4 className="font-black text-slate-800 uppercase text-xs tracking-widest">Contacto y Domicilio</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Dirección Completa</label>
                  <input className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none" value={newStudentForm.address} onChange={e => setNewStudentForm(prev => ({...prev, address: e.target.value}))} />
               </div>
               <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Teléfono Estudiante</label>
                  <input className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none font-bold" value={newStudentForm.phone} onChange={e => setNewStudentForm(prev => ({...prev, phone: e.target.value}))} />
               </div>
               <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-indigo-500 font-bold">Correo Institucional *</label>
                  <input required className="w-full p-3 bg-white border border-indigo-100 rounded-xl outline-none font-medium text-indigo-600" value={newStudentForm.email} onChange={e => setNewStudentForm(prev => ({...prev, email: e.target.value}))} />
               </div>
               <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Correo Personal / Alternativo</label>
                  <input className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none" value={newStudentForm.altEmail} onChange={e => setNewStudentForm(prev => ({...prev, altEmail: e.target.value}))} />
               </div>
            </div>
          </div>

          {/* 3. GRUPO FAMILIAR */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b-2 border-rose-100 pb-2">
              <Heart className="text-rose-400" size={18} />
              <h4 className="font-black text-slate-800 uppercase text-xs tracking-widest">Responsable / Grupo Familiar</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Nombre Completo del Tutor *</label>
                  <input required className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none font-bold" value={newStudentForm.parentName} onChange={e => setNewStudentForm(prev => ({...prev, parentName: e.target.value}))} />
               </div>
               <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Vínculo (Madre/Padre/Otro)</label>
                  <input className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none" value={newStudentForm.parentRelation} onChange={e => setNewStudentForm(prev => ({...prev, parentRelation: e.target.value}))} />
               </div>
               <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Teléfono Tutor</label>
                  <input className="w-full p-3 bg-white border border-slate-200 rounded-xl outline-none font-bold" value={newStudentForm.parentPhone} onChange={e => setNewStudentForm(prev => ({...prev, parentPhone: e.target.value}))} />
               </div>
               <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-black uppercase text-rose-500 font-bold">Correo Institucional Familia *</label>
                  <input required className="w-full p-3 bg-white border border-rose-100 rounded-xl outline-none font-medium text-rose-600" value={newStudentForm.parentEmail} onChange={e => setNewStudentForm(prev => ({...prev, parentEmail: e.target.value}))} />
               </div>
            </div>
          </div>

          {/* 4. INCLUSIÓN Y APOYOS */}
          <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100 space-y-6">
            <div className="flex items-center justify-between border-b border-amber-200 pb-4">
              <div className="flex items-center gap-3">
                 <ShieldCheck className="text-amber-600" size={24} />
                 <h4 className="font-black text-amber-900 uppercase text-xs tracking-widest">Proyecto de Inclusión (P.P.I)</h4>
              </div>
              <label className="flex items-center cursor-pointer">
                 <div className="relative">
                   <input type="checkbox" className="sr-only" checked={newStudentForm.hasInclusion} onChange={e => setNewStudentForm(prev => ({...prev, hasInclusion: e.target.checked}))} />
                   <div className={`block w-14 h-8 rounded-full transition-colors ${newStudentForm.hasInclusion ? 'bg-amber-500' : 'bg-slate-300'}`}></div>
                   <div className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${newStudentForm.hasInclusion ? 'translate-x-6' : ''}`}></div>
                 </div>
                 <span className="ml-3 text-xs font-black text-amber-800 uppercase">¿Posee Proyecto?</span>
              </label>
            </div>
            
            {newStudentForm.hasInclusion && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in zoom-in-95">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-amber-700">Tipo de Discapacidad / Apoyo</label>
                    <textarea className="w-full p-4 bg-white border border-amber-200 rounded-2xl outline-none text-sm h-32" placeholder="Describa el diagnóstico o áreas de apoyo..." value={newStudentForm.otherInclusion} onChange={e => setNewStudentForm(prev => ({...prev, otherInclusion: e.target.value}))} />
                 </div>
                 <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-amber-700">Intervención de Equipos</p>
                    {['MAI (Maestra de Inclusión)', 'EOE (Equipo Orientación)', 'Acompañante Externo'].map(type => (
                      <label key={type} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-amber-100 cursor-pointer hover:bg-amber-100/50 transition-colors">
                        <input type="checkbox" className="w-4 h-4 rounded text-amber-600 border-amber-300 focus:ring-amber-500" />
                        <span className="text-xs font-bold text-slate-700">{type}</span>
                      </label>
                    ))}
                 </div>
              </div>
            )}
          </div>

          {/* 5. RESPONSABLES DE TRAYECTORIA */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b-2 border-slate-200 pb-2">
              <Phone className="text-slate-400" size={18} />
              <h4 className="font-black text-slate-800 uppercase text-xs tracking-widest">Responsables de Trayectoria (Escuela)</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {[
                 { label: 'Docente / Preceptor', key: 'teacher' },
                 { label: 'Maestra Inclusión (MAI)', key: 'mai' },
                 { label: 'Referente EOE', key: 'eoe' },
                 { label: 'Directivo a Cargo', key: 'directive' }
               ].map(resp => (
                 <div key={resp.key} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3">
                    <p className="text-[10px] font-black uppercase text-slate-400">{resp.label}</p>
                    <input placeholder="Nombre completo" className="w-full p-2 bg-slate-50 border border-slate-100 rounded-lg text-sm" />
                    <input placeholder="Teléfono de contacto" className="w-full p-2 bg-slate-50 border border-slate-100 rounded-lg text-sm" />
                 </div>
               ))}
            </div>
          </div>
        </form>

        <div className="absolute bottom-0 left-0 right-0 p-8 bg-white border-t border-slate-200 flex justify-end gap-4 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
          <button onClick={onCancel} className="px-8 py-3 font-bold text-slate-500 hover:text-slate-800 transition-colors">Cancelar</button>
          <button onClick={() => handleIndividualSave()} className="px-12 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all flex items-center gap-3">
            <Save size={20} /> Guardar Cambios en Legajo
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <Layout activeView={activeView} setActiveView={setActiveView} userEmail="docente@sowell.edu.ar">
      {/* Modales de Eliminación y Backup (Igual que el anterior pero con lógica corregida) */}
      {showDeleteConfirm && studentToDelete && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95">
            <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-800 text-center mb-2">¿Confirmar eliminación?</h3>
            <p className="text-slate-500 text-center mb-8 text-sm">Estás por borrar el legajo de <span className="font-bold text-slate-700">{studentToDelete.lastName}, {studentToDelete.firstName}</span>. Esta acción no se puede deshacer.</p>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => { setShowDeleteConfirm(false); setStudentToDelete(null); }} className="p-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-colors">Cancelar</button>
              <button onClick={() => { setShowDeleteConfirm(false); setShowBackupConfirm(true); }} className="p-4 bg-rose-600 text-white rounded-2xl font-bold hover:bg-rose-700 shadow-lg shadow-rose-200 transition-all">Sí, eliminar</button>
            </div>
          </div>
        </div>
      )}

      {showBackupConfirm && studentToDelete && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in fade-in">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileDown size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-800 text-center mb-2">¿Realizar Back up?</h3>
            <p className="text-slate-500 text-center mb-8 text-sm">¿Deseas descargar la <strong>información completa</strong> (Legajo Institucional) antes de borrar definitivamente los datos?</p>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={deleteStudentFinal} className="p-4 border border-slate-200 text-slate-400 rounded-2xl font-bold hover:bg-slate-50 transition-colors">No, solo borrar</button>
              <button onClick={handleBackupAndClear} className="p-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2">
                <CheckCircle size={18} /> Sí, hacer Backup
              </button>
            </div>
          </div>
        </div>
      )}

      {activeView === ViewType.DASHBOARD && (
        <div className="space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { label: 'Alumnos', value: students.length, icon: Users, color: 'bg-indigo-600' },
                { label: 'Legajos', value: '42', icon: FileCheck, color: 'bg-emerald-500' },
                { label: 'Novedades', value: '14', icon: CalendarClock, color: 'bg-amber-500' },
                { label: 'Alertas', value: '3', icon: BarChart3, color: 'bg-rose-500' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 flex items-center gap-4 hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 rounded-xl ${stat.color} text-white flex items-center justify-center`}><stat.icon size={24} /></div>
                  <div><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p><p className="text-2xl font-black text-slate-800">{stat.value}</p></div>
                </div>
              ))}
            </div>

            <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
                 <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3 mb-6 relative z-10"><Layers className="text-indigo-600" size={32} /> Modificación por Bloque</h2>
                 <div className="flex flex-col md:flex-row gap-6 items-end p-8 bg-slate-50 rounded-3xl border border-slate-100 relative z-10">
                    <div className="flex-1 space-y-3 w-full">
                      <label className="text-[11px] font-black uppercase text-indigo-400 tracking-widest">Curso para completar legajos</label>
                      <select className="w-full p-4 bg-white border border-slate-200 rounded-2xl outline-none font-black text-slate-700" value={bulkEditGrade} onChange={e => setBulkEditGrade(e.target.value)}>
                         {['1º A', '1º B', '2º A', '2º B', '3º A', '3º B', '4º A', '4º B', '5º A', '5º B', '6º A', '6º B'].map(g => <option key={g}>{g}</option>)}
                      </select>
                    </div>
                    <button onClick={() => { if (filteredBulkStudents.length === 0) return alert('No hay alumnos.'); setBulkEditIndex(0); loadStudentIntoForm(filteredBulkStudents[0]); setIsBulkEditing(true); }}
                      className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl"
                    >Empezar Modificación <ChevronRight size={20} /></button>
                 </div>
            </div>
        </div>
      )}

      {activeView === ViewType.STUDENTS && (
        <div className="space-y-6">
          {isCreatingIndividual && renderFormModal("Crear Nuevo Legajo Estudiantil", () => setIsCreatingIndividual(false))}
          {isEditingIndividual && renderFormModal("Actualizar Legajo Único", () => setIsEditingIndividual(false))}
          
          <StudentTable 
            students={students} 
            onSelectStudent={(s) => { setSelectedStudent(s); setActiveView(ViewType.STUDENT_DETAIL); }} 
            onEditStudent={(s) => { loadStudentIntoForm(s); setIsEditingIndividual(true); }}
            onDeleteStudent={(s) => { setStudentToDelete(s); setShowDeleteConfirm(true); }}
            onMassLoadClick={() => setActiveView(ViewType.MASS_LOAD)} 
            onCreateStudentClick={() => setIsCreatingIndividual(true)} 
          />
        </div>
      )}

      {activeView === ViewType.MASS_LOAD && <MassLoad onSave={handleMassLoadSave} onCancel={() => setActiveView(ViewType.STUDENTS)} />}
      {activeView === ViewType.STUDENT_DETAIL && selectedStudent && (
        <StudentDetail student={selectedStudent} observations={MOCK_OBSERVATIONS.filter(o => o.studentId === selectedStudent.id)} onBack={() => setActiveView(ViewType.STUDENTS)} />
      )}
      {activeView === ViewType.INTEGRATION && <IntegrationPanel />}
    </Layout>
  );
};

export default App;
