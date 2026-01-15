
import React from 'react';
import { Search, Filter, UserPlus, FileText, UserRoundPlus, Edit3, Trash2 } from 'lucide-react';
import { Student } from '../types';

interface StudentTableProps {
  students: Student[];
  onSelectStudent: (student: Student) => void;
  onEditStudent: (student: Student) => void;
  onDeleteStudent: (student: Student) => void;
  onMassLoadClick: () => void;
  onCreateStudentClick: () => void;
}

const StudentTable: React.FC<StudentTableProps> = ({ 
  students, 
  onSelectStudent, 
  onEditStudent,
  onDeleteStudent,
  onMassLoadClick, 
  onCreateStudentClick 
}) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredStudents = students.filter(s => 
    `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.dni.includes(searchTerm)
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm animate-in fade-in duration-500">
      <div className="p-4 border-b border-slate-100 flex flex-col xl:flex-row gap-4 items-center justify-between bg-white">
        <div className="relative w-full xl:max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nombre, apellido o DNI..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-500 transition-all text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto justify-end">
          <button className="flex items-center gap-2 px-4 py-2.5 text-slate-600 hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors text-sm font-medium">
            <Filter size={18} />
            <span className="hidden sm:inline">Filtros</span>
          </button>
          <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>
          <button onClick={onCreateStudentClick} className="flex-1 sm:flex-none bg-white text-indigo-600 border border-indigo-200 px-4 py-2.5 rounded-xl font-bold hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 shadow-sm text-sm">
            <UserRoundPlus size={18} /> Cargar Estudiante
          </button>
          <button onClick={onMassLoadClick} className="flex-1 sm:flex-none bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-md text-sm">
            <UserPlus size={18} /> Carga Masiva
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 text-[10px] uppercase font-black tracking-widest">
            <tr>
              <th className="px-6 py-4">Estudiante</th>
              <th className="px-6 py-4">DNI</th>
              <th className="px-6 py-4">Curso</th>
              <th className="px-6 py-4">Estado</th>
              <th className="px-6 py-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={student.avatar} className="w-10 h-10 rounded-full border border-slate-200 shadow-sm" alt={student.firstName} />
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800 leading-tight">{student.lastName}, {student.firstName}</span>
                      <span className="text-[10px] text-slate-400 font-mono tracking-tighter">{student.email}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600 font-bold text-sm">{student.dni}</td>
                <td className="px-6 py-4">
                   <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[10px] font-black uppercase tracking-tight">
                    {student.grade}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-black tracking-tighter ${
                    student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {student.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => onEditStudent(student)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                      title="Modificar Legajo"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button 
                      onClick={() => onDeleteStudent(student)}
                      className="p-2 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                      title="Eliminar Legajo"
                    >
                      <Trash2 size={18} />
                    </button>
                    <button 
                      onClick={() => onSelectStudent(student)}
                      className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg font-bold text-xs hover:bg-indigo-100 transition-all border border-indigo-100"
                    >
                      <FileText size={14} /> Ver Detalle
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {filteredStudents.length === 0 && (
        <div className="p-16 text-center">
          <div className="mx-auto w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4 border-2 border-dashed border-slate-200">
            <Search size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No se encontraron resultados</h3>
        </div>
      )}
    </div>
  );
};

export default StudentTable;
