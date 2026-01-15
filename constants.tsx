
import { Student, Observation } from './types';

export const MOCK_STUDENTS: Student[] = [
  { id: '1', firstName: 'Juan', lastName: 'Pérez', dni: '45.123.456', grade: '4º A', status: 'active', email: 'jperez@escuela.edu.ar', avatar: 'https://picsum.photos/seed/juan/100/100' },
  { id: '2', firstName: 'Sofía', lastName: 'García', dni: '46.789.012', grade: '5º B', status: 'active', email: 'sgarcia@escuela.edu.ar', avatar: 'https://picsum.photos/seed/sofia/100/100' },
  { id: '3', firstName: 'Mateo', lastName: 'Rodríguez', dni: '44.555.666', grade: '6º C', status: 'active', email: 'mrodriguez@escuela.edu.ar', avatar: 'https://picsum.photos/seed/mateo/100/100' },
  { id: '4', firstName: 'Martina', lastName: 'López', dni: '47.111.222', grade: '4º A', status: 'active', email: 'mlopez@escuela.edu.ar', avatar: 'https://picsum.photos/seed/martina/100/100' },
];

export const MOCK_OBSERVATIONS: Observation[] = [
  { id: 'o1', studentId: '1', date: '2024-03-10', teacher: 'Prof. Ana Martínez', category: 'academic', content: 'Excelente desempeño en el examen de matemáticas. Muestra gran compromiso.', sentiment: 'positive' },
  { id: 'o2', studentId: '1', date: '2024-03-15', teacher: 'Preceptor Carlos G.', category: 'behavior', content: 'Llega tarde de forma recurrente al primer bloque.', sentiment: 'negative' },
  { id: 'o3', studentId: '2', date: '2024-03-12', teacher: 'Dra. Elena Ruiz', category: 'medical', content: 'Certificado médico presentado por cuadro gripal.', sentiment: 'neutral' },
];

export const INTEGRATION_STEPS = [
  { title: 'Google Forms', status: 'connected', description: 'Vinculado para carga de novedades diaria.' },
  { title: 'Google Sheets', status: 'connected', description: 'Base de datos maestra en tiempo real.' },
  { title: 'Google Docs', status: 'ready', description: 'Plantilla de legajo lista para generación.' },
  { title: 'Apps Script', status: 'active', description: 'Motor de automatización ejecutándose.' },
];
