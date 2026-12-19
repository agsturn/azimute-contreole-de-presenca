import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { Membro, Atividade, RegistroPresenca, Usuario, AttendanceStatus, Role } from '../types';
import { membrosMock, atividadesMock, presencasMock, usuarioLogado } from '../data/mockData';

// Camada de "serviço" — hoje aponta para mocks em memória, mas toda a UI
// consome somente esta interface. Trocar por chamadas HTTP reais no futuro
// não deve exigir mudanças nas telas.

interface AppContextValue {
  usuario: Usuario | null;
  isLoggedIn: boolean;
  login: (email: string, senha: string) => Promise<{ ok: boolean; erro?: string }>;
  logout: () => void;

  membros: Membro[];
  addMembro: (m: Omit<Membro, 'id'>) => Membro;
  getMembro: (id: string) => Membro | undefined;

  atividades: Atividade[];
  addAtividade: (a: Omit<Atividade, 'id' | 'status' | 'convocados'>) => Atividade;
  getAtividade: (id: string) => Atividade | undefined;

  presencas: RegistroPresenca[];
  setPresenca: (atividadeId: string, membroId: string, status: AttendanceStatus, obs?: string) => void;
  finalizarChamada: (atividadeId: string) => void;
  presencasDaAtividade: (atividadeId: string) => RegistroPresenca[];
  historicoDoMembro: (membroId: string) => { atividade: Atividade; status: AttendanceStatus }[];
  statsDoMembro: (membroId: string) => { presencas: number; ausencias: number; justificadas: number; atrasos: number; frequencia: number };
  statsGerais: () => { frequenciaGeral: number; porSecao: { secao: string; pct: number; registros: string }[] };

  podeGerenciarMembros: boolean;
  podeCriarAtividades: boolean;
  podeFazerChamada: boolean;
  podeVerUsuariosAutorizados: boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const PERMISSOES: Record<Role, { gerenciarMembros: boolean; criarAtividades: boolean; fazerChamada: boolean; usuariosAutorizados: boolean }> = {
  admin: { gerenciarMembros: true, criarAtividades: true, fazerChamada: true, usuariosAutorizados: true },
  chefe_secao: { gerenciarMembros: true, criarAtividades: true, fazerChamada: true, usuariosAutorizados: true },
  chefe: { gerenciarMembros: false, criarAtividades: true, fazerChamada: true, usuariosAutorizados: false },
  responsavel: { gerenciarMembros: false, criarAtividades: false, fazerChamada: false, usuariosAutorizados: false },
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [membros, setMembros] = useState<Membro[]>(membrosMock);
  const [atividades, setAtividades] = useState<Atividade[]>(atividadesMock);
  const [presencas, setPresencas] = useState<RegistroPresenca[]>(presencasMock);

  const login = useCallback(async (email: string, senha: string) => {
    await new Promise(r => setTimeout(r, 600)); // simula latência de rede
    if (!email || !senha) return { ok: false, erro: 'Preencha e-mail e senha.' };
    if (senha.length < 4) return { ok: false, erro: 'E-mail ou senha inválidos.' };
    setUsuario(usuarioLogado);
    setIsLoggedIn(true);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setUsuario(null);
  }, []);

  const addMembro = useCallback((m: Omit<Membro, 'id'>) => {
    const novo: Membro = { ...m, id: `m${Date.now()}` };
    setMembros(prev => [...prev, novo]);
    return novo;
  }, []);

  const getMembro = useCallback((id: string) => membros.find(m => m.id === id), [membros]);

  const addAtividade = useCallback((a: Omit<Atividade, 'id' | 'status' | 'convocados'>) => {
    const nova: Atividade = { ...a, id: `a${Date.now()}`, status: 'agendada', convocados: membros.map(m => m.id) };
    setAtividades(prev => [nova, ...prev]);
    return nova;
  }, [membros]);

  const getAtividade = useCallback((id: string) => atividades.find(a => a.id === id), [atividades]);

  const setPresenca = useCallback((atividadeId: string, membroId: string, status: AttendanceStatus, obs?: string) => {
    setPresencas(prev => {
      const existe = prev.find(p => p.atividadeId === atividadeId && p.membroId === membroId);
      if (existe) {
        return prev.map(p => (p.atividadeId === atividadeId && p.membroId === membroId ? { ...p, status, observacao: obs ?? p.observacao } : p));
      }
      return [...prev, { atividadeId, membroId, status, observacao: obs }];
    });
  }, []);

  const finalizarChamada = useCallback((atividadeId: string) => {
    setAtividades(prev => prev.map(a => (a.id === atividadeId ? { ...a, status: 'concluida' } : a)));
  }, []);

  const presencasDaAtividade = useCallback(
    (atividadeId: string) => presencas.filter(p => p.atividadeId === atividadeId),
    [presencas]
  );

  const historicoDoMembro = useCallback(
    (membroId: string) => {
      return presencas
        .filter(p => p.membroId === membroId)
        .map(p => ({ atividade: atividades.find(a => a.id === p.atividadeId)!, status: p.status }))
        .filter(h => h.atividade)
        .sort((a, b) => (a.atividade.data < b.atividade.data ? 1 : -1));
    },
    [presencas, atividades]
  );

  const statsDoMembro = useCallback(
    (membroId: string) => {
      const registros = presencas.filter(p => p.membroId === membroId);
      const presencasN = registros.filter(r => r.status === 'presente').length;
      const ausencias = registros.filter(r => r.status === 'ausente').length;
      const justificadas = registros.filter(r => r.status === 'justificada').length;
      const atrasos = registros.filter(r => r.status === 'atrasado').length;
      const total = registros.length || 1;
      const frequencia = Math.round(((presencasN + atrasos) / total) * 100);
      return { presencas: presencasN, ausencias, justificadas, atrasos, frequencia };
    },
    [presencas]
  );

  const statsGerais = useCallback(() => {
    const total = presencas.length || 1;
    const positivos = presencas.filter(p => p.status === 'presente' || p.status === 'atrasado').length;
    const frequenciaGeral = Math.round((positivos / total) * 100);

    const secoes = ['Lobinho', 'Escoteiro', 'Sênior', 'Pioneiro'];
    const porSecao = secoes.map(secao => {
      const idsDaSecao = membros.filter(m => m.secao === secao).map(m => m.id);
      const regs = presencas.filter(p => idsDaSecao.includes(p.membroId));
      const pos = regs.filter(r => r.status === 'presente' || r.status === 'atrasado').length;
      const pct = regs.length ? Math.round((pos / regs.length) * 100) : 0;
      return { secao, pct, registros: `${pos} de ${regs.length}` };
    });

    return { frequenciaGeral, porSecao };
  }, [presencas, membros]);

  const perms = PERMISSOES[usuario?.role ?? 'responsavel'];

  const value: AppContextValue = useMemo(
    () => ({
      usuario,
      isLoggedIn,
      login,
      logout,
      membros,
      addMembro,
      getMembro,
      atividades,
      addAtividade,
      getAtividade,
      presencas,
      setPresenca,
      finalizarChamada,
      presencasDaAtividade,
      historicoDoMembro,
      statsDoMembro,
      statsGerais,
      podeGerenciarMembros: perms.gerenciarMembros,
      podeCriarAtividades: perms.criarAtividades,
      podeFazerChamada: perms.fazerChamada,
      podeVerUsuariosAutorizados: perms.usuariosAutorizados,
    }),
    [usuario, isLoggedIn, membros, atividades, presencas]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp deve ser usado dentro de AppProvider');
  return ctx;
}
