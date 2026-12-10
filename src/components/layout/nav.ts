import {
  Activity, Atom, BookOpen, Brain, Dumbbell, FlaskConical, GraduationCap, HeartPulse, LayoutDashboard, Library, Map, Microscope,
  Salad, Stethoscope, Timer, User, Zap, MessageCircleQuestion, type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  short: string;
  icon: LucideIcon;
  group: 'Inicio' | 'Aprender' | 'Experimentar' | 'Fisiología' | 'Clínica' | 'Evaluación';
  color: string;
}

export const NAV: NavItem[] = [
  { to: '/', label: 'Dashboard', short: 'Inicio', icon: LayoutDashboard, group: 'Inicio', color: 'text-metab-500' },
  { to: '/academia', label: 'Academia de bioquímica', short: 'Academia', icon: GraduationCap, group: 'Aprender', color: 'text-metab-500' },
  { to: '/biblioteca', label: 'Biblioteca científica', short: 'Biblioteca', icon: Library, group: 'Aprender', color: 'text-metab-500' },
  { to: '/tutor', label: 'Tutor local', short: 'Tutor', icon: MessageCircleQuestion, group: 'Aprender', color: 'text-horm-500' },
  { to: '/atlas', label: 'Atlas metabólico', short: 'Atlas', icon: Map, group: 'Experimentar', color: 'text-metab-500' },
  { to: '/atp', label: 'Motor de ATP', short: 'ATP', icon: Zap, group: 'Experimentar', color: 'text-atp-500' },
  { to: '/simulador', label: 'Simulador energético', short: 'Simulador', icon: Activity, group: 'Experimentar', color: 'text-cata-500' },
  { to: '/laboratorio', label: 'Laboratorio celular', short: 'Mitocondria', icon: Microscope, group: 'Experimentar', color: 'text-atp-500' },
  { to: '/organos', label: 'Explorador de órganos', short: 'Órganos', icon: HeartPulse, group: 'Fisiología', color: 'text-alert-500' },
  { to: '/endocrino', label: 'Sistema endocrino', short: 'Hormonas', icon: Brain, group: 'Fisiología', color: 'text-horm-500' },
  { to: '/nutricion', label: 'Nutrición y digestión', short: 'Nutrición', icon: Salad, group: 'Fisiología', color: 'text-ana-500' },
  { to: '/deporte', label: 'Metabolismo deportivo', short: 'Deporte', icon: Dumbbell, group: 'Fisiología', color: 'text-cata-500' },
  { to: '/estados', label: 'Estados fisiológicos', short: 'Estados', icon: Timer, group: 'Fisiología', color: 'text-metab-500' },
  { to: '/patologias', label: 'Patologías metabólicas', short: 'Patologías', icon: FlaskConical, group: 'Clínica', color: 'text-alert-500' },
  { to: '/casos', label: 'Casos clínicos', short: 'Casos', icon: Stethoscope, group: 'Clínica', color: 'text-alert-500' },
  { to: '/examenes', label: 'Exámenes y retos', short: 'Retos', icon: BookOpen, group: 'Evaluación', color: 'text-horm-500' },
  { to: '/perfil', label: 'Perfil y progreso', short: 'Perfil', icon: User, group: 'Evaluación', color: 'text-ana-500' },
];

export const MOBILE_PRIMARY = ['/', '/academia', '/atlas', '/simulador'];

export { Atom };
