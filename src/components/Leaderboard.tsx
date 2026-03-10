import React from 'react';
import { Trophy, Medal, Crown, TrendingUp, Users } from 'lucide-react';
import { cn } from '../types';

export const Leaderboard: React.FC = () => {
  const topUsers = [
    { name: 'Elena Rodríguez', area: 'Marketing', score: 4500, rank: 1 },
    { name: 'Carlos Slim', area: 'Manufactura', score: 4200, rank: 2 },
    { name: 'Mariana Garza', area: 'Ingeniería', score: 3900, rank: 3 },
    { name: 'Roberto Cantú', area: 'Logística', score: 3500, rank: 4 },
    { name: 'Sofía Villarreal', area: 'RRHH', score: 3100, rank: 5 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-whirlpool-blue">Ranking Semanal de IA</h2>
        <p className="text-slate-500 mt-2">Los colaboradores más activos impulsando la innovación en Whirlpool.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end max-w-4xl mx-auto pt-10">
        {/* Rank 2 */}
        <div className="order-2 md:order-1">
          <div className="bg-white p-6 rounded-t-3xl border-x border-t border-slate-100 shadow-sm text-center relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 border-4 border-white">
              <Medal size={24} />
            </div>
            <p className="font-bold text-slate-800 mt-4">{topUsers[1].name}</p>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{topUsers[1].area}</p>
            <div className="mt-4 py-2 bg-slate-50 rounded-xl">
              <p className="text-xl font-black text-whirlpool-blue">{topUsers[1].score}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Puntos</p>
            </div>
          </div>
          <div className="h-24 bg-slate-100 rounded-b-3xl"></div>
        </div>

        {/* Rank 1 */}
        <div className="order-1 md:order-2">
          <div className="bg-white p-8 rounded-t-3xl border-x border-t border-whirlpool-accent shadow-xl text-center relative">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-amber-400 rounded-full flex items-center justify-center text-white border-4 border-white shadow-lg">
              <Crown size={32} />
            </div>
            <p className="font-black text-xl text-slate-800 mt-6">{topUsers[0].name}</p>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{topUsers[0].area}</p>
            <div className="mt-6 py-4 bg-whirlpool-light rounded-2xl border border-whirlpool-accent/20">
              <p className="text-3xl font-black text-whirlpool-blue">{topUsers[0].score}</p>
              <p className="text-[10px] font-bold text-whirlpool-blue uppercase tracking-widest">Puntos</p>
            </div>
          </div>
          <div className="h-40 bg-whirlpool-blue rounded-b-3xl"></div>
        </div>

        {/* Rank 3 */}
        <div className="order-3">
          <div className="bg-white p-6 rounded-t-3xl border-x border-t border-slate-100 shadow-sm text-center relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 border-4 border-white">
              <Medal size={24} />
            </div>
            <p className="font-bold text-slate-800 mt-4">{topUsers[2].name}</p>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{topUsers[2].area}</p>
            <div className="mt-4 py-2 bg-slate-50 rounded-xl">
              <p className="text-xl font-black text-whirlpool-blue">{topUsers[2].score}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Puntos</p>
            </div>
          </div>
          <div className="h-16 bg-slate-200 rounded-b-3xl"></div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h4 className="font-bold text-slate-800">Top Colaboradores</h4>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
              <Users size={16} />
              Global
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-whirlpool-accent">
              <TrendingUp size={16} />
              Esta Semana
            </div>
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          {topUsers.map((user, i) => (
            <div key={i} className="px-8 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-6">
                <span className="w-6 text-sm font-black text-slate-300">#0{user.rank}</span>
                <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?u=${user.name}`} alt={user.name} />
                </div>
                <div>
                  <p className="font-bold text-slate-700">{user.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user.area}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-whirlpool-blue">{user.score}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Puntos</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
