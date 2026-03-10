import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Globe, 
  Lock,
  CheckCircle2
} from 'lucide-react';
import { UserRole } from '../types';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-whirlpool-gray flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-whirlpool-blue rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-whirlpool-accent rounded-full blur-[120px]"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-white rounded-[40px] shadow-2xl border border-white p-12 relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-20 h-20 bg-whirlpool-blue rounded-3xl flex items-center justify-center text-white font-black text-4xl mb-6 shadow-xl shadow-whirlpool-blue/20">
            W
          </div>
          <h1 className="text-3xl font-black text-whirlpool-blue tracking-tight">Whirlpool AI Hub</h1>
          <p className="text-slate-500 mt-2 font-medium">Plataforma Corporativa de Aprendizaje & IA</p>
        </div>

        <div className="space-y-6">
          <div className="bg-whirlpool-light/50 border border-whirlpool-light p-6 rounded-3xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center text-whirlpool-blue shadow-sm">
                <ShieldCheck size={24} />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-slate-800">Acceso Seguro SSO</p>
                <p className="text-xs text-slate-500">Autenticación vía Google Workspace</p>
              </div>
            </div>
            <ul className="space-y-2">
              {['Exclusivo para empleados Whirlpool', 'Reconocimiento automático de área', 'Seguridad de datos GIT Labs'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  <CheckCircle2 size={14} className="text-whirlpool-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <button 
              onClick={() => onLogin(UserRole.USER)}
              className="w-full btn-primary py-4 text-lg font-bold shadow-lg shadow-whirlpool-accent/20 group"
            >
              Continuar con Cuenta Whirlpool
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="flex items-center gap-4 py-2">
              <div className="flex-1 h-px bg-slate-100"></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Otras opciones</span>
              <div className="flex-1 h-px bg-slate-100"></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => onLogin(UserRole.SUPER_ADMIN)}
                className="btn-outline py-3 text-sm font-bold"
              >
                <Lock size={16} />
                Súper Admin
              </button>
              <button 
                onClick={() => onLogin(UserRole.CONTENT_ADMIN)}
                className="btn-outline py-3 text-sm font-bold"
              >
                <Lock size={16} />
                Content Admin
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-50 flex items-center justify-between text-slate-400">
          <div className="flex items-center gap-2">
            <Globe size={14} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Global Support</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest">© 2026 Whirlpool Corp.</p>
        </div>
      </motion.div>
    </div>
  );
};
