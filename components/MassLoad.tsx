
import React, { useState, useMemo } from 'react';
import { UserPlus, ClipboardList, CheckCircle, AlertCircle } from 'lucide-react';
import { Student } from '../types';

interface MassLoadProps {
  onSave: (students: Partial<Student>[]) => void;
  onCancel: () => void;
}

const MassLoad: React.FC<MassLoadProps> = ({ onSave, onCancel }) => {
  const [selectedGrade, setSelectedGrade] = useState('1');
  const [selectedDiv, setSelectedDiv] = useState('A');
  const [rawText, setRawText] = useState('');

  const grades = ['1', '2', '3', '4', '5', '6'];
  const divisions = ['A', 'B', 'C'];

  const capitalize = (text: string) => {
    if (!text) return '';
    return text
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const parsedStudents = useMemo(() => {
    if (!rawText.trim()) return [];

    return rawText.split('\n')
      .filter(line => line.trim() && line.includes(','))
      .map((line, index) => {
        const [last, first] = line.split(',').map(s => s.trim());
        return {
          tempId: index,
          lastName: capitalize(last),
          firstName: capitalize(first),
          grade: `${selectedGrade}º ${selectedDiv}`
        };
      });
  }, [rawText, selectedGrade, selectedDiv]);

  const handleSave = () => {
    const finalStudents = parsedStudents.map(p => {
      const firstFirstName = p.firstName.split(' ')[0].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s/g, '');
      const firstLastName = p.lastName.split(' ')[0].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s/g, '');
      
      const studentEmail = `${firstFirstName}.${firstLastName}.est@sowell.edu.ar`;
      const familyEmail = `${firstFirstName}.${firstLastName}.fam@sowell.edu.ar`;
      
      return {
        firstName: p.firstName,
        lastName: p.lastName,
        grade: p.grade,
        status: 'active' as const,
        dni: 'Pendiente',
        email: studentEmail,
        parentEmail: familyEmail
      };
    });
    onSave(finalStudents);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
            <UserPlus size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Carga Masiva de Alumnos</h2>
            <p className="text-sm text-slate-500">Formato esperado: <strong>Apellido, Nombre</strong> (Uno por línea)</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 relative z-10">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Seleccionar Curso de Destino</label>
            <div className="flex gap-2">
              <select 
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
                className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none cursor-pointer hover:bg-white transition-colors"
              >
                {grades.map(g => <option key={g} value={g}>{g}º Año</option>)}
              </select>
              <select 
                value={selectedDiv}
                onChange={(e) => setSelectedDiv(e.target.value)}
                className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none cursor-pointer hover:bg-white transition-colors"
              >
                {divisions.map(d => <option key={d} value={d}>División {d}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="space-y-2 relative z-10">
          <label className="text-sm font-bold text-slate-700 flex justify-between items-center">
            <span>Lista de Estudiantes</span>
            <span className="text-[10px] font-black uppercase text-indigo-400">Pegar lista desde Excel o TXT</span>
          </label>
          <textarea 
            placeholder="Ejemplo:&#10;COSTAS LIMA, Bautista&#10;GARCIA, Maria Pilar&#10;LOPEZ, Juan"
            className="w-full h-64 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 outline-none font-mono text-sm leading-relaxed"
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
          />
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-[0.02]">
          <ClipboardList size={180} />
        </div>
      </div>

      {parsedStudents.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden animate-in slide-in-from-bottom-4">
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
            <h3 className="font-bold text-slate-700 flex items-center gap-2">
              <ClipboardList size={18} />
              Previsualización de Importación ({parsedStudents.length} alumnos)
            </h3>
            <div className="flex gap-2">
               <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">ESTUDIANTE .EST</span>
               <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded">FAMILIA .FAM</span>
            </div>
          </div>
          <div className="max-h-64 overflow-y-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="sticky top-0 bg-white border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                <tr>
                  <th className="px-6 py-3">Alumno</th>
                  <th className="px-6 py-3">Correo Institucional</th>
                  <th className="px-6 py-3">Correo Fam. Predeterminado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {parsedStudents.map((s) => {
                  const firstFirstName = s.firstName.split(' ')[0].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s/g, '');
                  const firstLastName = s.lastName.split(' ')[0].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s/g, '');
                  
                  const studentEmail = `${firstFirstName}.${firstLastName}.est@sowell.edu.ar`;
                  const familyEmail = `${firstFirstName}.${firstLastName}.fam@sowell.edu.ar`;

                  return (
                    <tr key={s.tempId} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-3">
                        <span className="font-bold text-slate-800">{s.lastName}</span>, {s.firstName}
                      </td>
                      <td className="px-6 py-3 text-[10px] font-mono text-indigo-500">{studentEmail}</td>
                      <td className="px-6 py-3 text-[10px] font-mono text-rose-500">{familyEmail}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
            <button 
              onClick={onCancel}
              className="px-4 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-xl transition-colors"
            >
              Descartar
            </button>
            <button 
              onClick={handleSave}
              className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <CheckCircle size={18} />
              Confirmar Importación
            </button>
          </div>
        </div>
      )}

      {rawText && parsedStudents.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-center gap-3 text-amber-700 animate-pulse">
          <AlertCircle size={20} />
          <p className="text-sm font-medium">Revisa el formato: Asegúrate de usar la <strong>coma (,)</strong> para separar el apellido del nombre en cada línea.</p>
        </div>
      )}
    </div>
  );
};

export default MassLoad;
