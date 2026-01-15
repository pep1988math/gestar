
export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  dni: string;
  grade: string;
  status: 'active' | 'graduated' | 'inactive';
  email: string;
  avatar?: string;
}

export interface Observation {
  id: string;
  studentId: string;
  date: string;
  teacher: string;
  category: 'academic' | 'behavior' | 'attendance' | 'medical';
  content: string;
  sentiment?: 'positive' | 'neutral' | 'negative';
}

export enum ViewType {
  DASHBOARD = 'DASHBOARD',
  STUDENTS = 'STUDENTS',
  STUDENT_DETAIL = 'STUDENT_DETAIL',
  INTEGRATION = 'INTEGRATION',
  MASS_LOAD = 'MASS_LOAD'
}
