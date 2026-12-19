// TODOS os dados abaixo são MOCK — camada isolada, pronta para ser trocada
// por chamadas de API real (ver src/services/*). Nenhum componente de UI
// deve importar dados fictícios diretamente; tudo passa pelo AppContext.

import { Membro, Atividade, RegistroPresenca, Usuario } from '../types';

export const usuarioLogado: Usuario = {
  id: 'u1',
  nome: 'Ana Gabriela',
  nomeGuerra: 'Ana',
  email: 'chefe.ana@escoteiros.org.br',
  role: 'chefe_secao',
  funcao: 'Chefe de Seção / Responsável',
  avatarSeed: 'ana',
};

export const membrosMock: Membro[] = [
  { id: 'm1', nomeCompleto: 'Ana Beatriz Costa', nomeGuerra: 'Bia', secao: 'Escoteiro', patrulha: 'Jaguar', dataNascimento: '12/03/2012', registroUEB: 'SP-483-01', observacoesMedicas: '', ativo: true, avatarSeed: 'bia' },
  { id: 'm2', nomeCompleto: 'Camila Ferreira', nomeGuerra: 'Cami', secao: 'Sênior', patrulha: 'Falcão', dataNascimento: '02/11/2009', registroUEB: 'SP-483-02', observacoesMedicas: 'Alergia a amendoim', ativo: true, avatarSeed: 'cami' },
  { id: 'm3', nomeCompleto: 'Fernanda Rocha', nomeGuerra: 'Fê', secao: 'Pioneiro', patrulha: 'Água', dataNascimento: '25/06/2007', registroUEB: 'SP-483-03', observacoesMedicas: '', ativo: true, avatarSeed: 'fe' },
  { id: 'm4', nomeCompleto: 'Gabriel Nunes', nomeGuerra: 'Gabi', secao: 'Pioneiro', patrulha: 'Água', dataNascimento: '30/01/2007', registroUEB: 'SP-483-04', observacoesMedicas: '', ativo: true, avatarSeed: 'gabi' },
  { id: 'm5', nomeCompleto: 'Juliana Xavier', nomeGuerra: 'Ju', secao: 'Sênior', patrulha: 'Falcão', dataNascimento: '14/09/2009', registroUEB: 'SP-483-05', observacoesMedicas: '', ativo: true, avatarSeed: 'ju' },
  { id: 'm6', nomeCompleto: 'Lucas Oliveira', nomeGuerra: 'Lobinho', secao: 'Lobinho', patrulha: 'Alcateia', dataNascimento: '18/01/2016', registroUEB: 'SP-483-06', observacoesMedicas: '', ativo: true, avatarSeed: 'lucas' },
  { id: 'm7', nomeCompleto: 'Marina Santos', nomeGuerra: 'Mar', secao: 'Lobinho', patrulha: 'Alcateia', dataNascimento: '03/05/2015', registroUEB: 'SP-483-07', observacoesMedicas: '', ativo: true, avatarSeed: 'marina' },
  { id: 'm8', nomeCompleto: 'Matheus Ribeiro', nomeGuerra: 'Math', secao: 'Escoteiro', patrulha: 'Lobo', dataNascimento: '21/07/2011', registroUEB: 'SP-483-08', observacoesMedicas: '', ativo: true, avatarSeed: 'math' },
  { id: 'm9', nomeCompleto: 'Pedro Almeida', nomeGuerra: 'Pedrão', secao: 'Escoteiro', patrulha: 'Jaguar', dataNascimento: '09/02/2012', registroUEB: 'SP-483-09', observacoesMedicas: 'Asma leve', ativo: true, avatarSeed: 'pedro' },
  { id: 'm10', nomeCompleto: 'Rafael Gonçalves', nomeGuerra: 'Rafa', secao: 'Sênior', patrulha: 'Falcão', dataNascimento: '16/12/2009', registroUEB: 'SP-483-10', observacoesMedicas: '', ativo: true, avatarSeed: 'rafa' },
  { id: 'm11', nomeCompleto: 'Thiago Mendes', nomeGuerra: 'Tigre', secao: 'Escoteiro', patrulha: 'Lobo', dataNascimento: '05/04/2011', registroUEB: 'SP-483-11', observacoesMedicas: '', ativo: true, avatarSeed: 'thiago' },
];

export const atividadesMock: Atividade[] = [
  {
    id: 'a1',
    nome: 'Atividade externa - Museu',
    data: '2026-09-04',
    horaInicio: '10:00',
    horaFim: '13:00',
    local: 'Museu de História Natural',
    tipo: 'Atividade externa',
    descricao: 'Visita guiada e atividade educativa.',
    status: 'agendada',
    convocados: membrosMock.map(m => m.id),
  },
  {
    id: 'a2',
    nome: 'Curso de primeiros socorros',
    data: '2026-08-21',
    horaInicio: '08:00',
    horaFim: '12:00',
    local: 'Corpo de Bombeiros',
    tipo: 'Curso/Treinamento',
    descricao: 'Treinamento prático de primeiros socorros para todas as seções.',
    status: 'agendada',
    convocados: membrosMock.map(m => m.id),
  },
  {
    id: 'a3',
    nome: 'Reunião semanal - Orientação',
    data: '2026-08-07',
    horaInicio: '14:00',
    horaFim: '17:00',
    local: 'Sede do grupo',
    tipo: 'Reunião semanal',
    descricao: 'Instrução de orientação e uso da bússola.',
    status: 'agendada',
    convocados: membrosMock.map(m => m.id),
  },
  {
    id: 'a4',
    nome: 'Reunião semanal - Nós e amarras',
    data: '2026-07-31',
    horaInicio: '14:00',
    horaFim: '17:00',
    local: 'Sede do grupo',
    tipo: 'Reunião semanal',
    descricao: 'Prática de nós e amarras básicas para a progressão.',
    status: 'concluida',
    convocados: membrosMock.map(m => m.id),
  },
  {
    id: 'a5',
    nome: 'Reunião semanal - Primeiros socorros',
    data: '2026-07-24',
    horaInicio: '14:00',
    horaFim: '17:00',
    local: 'Sede do grupo',
    tipo: 'Reunião semanal',
    descricao: 'Introdução a primeiros socorros básicos.',
    status: 'concluida',
    convocados: membrosMock.map(m => m.id),
  },
  {
    id: 'a6',
    nome: 'Acampamento de fim de semana',
    data: '2026-07-17',
    horaInicio: '08:00',
    local: 'Campo Escola',
    tipo: 'Acampamento',
    descricao: 'Acampamento de fim de semana com atividades de progressão.',
    status: 'concluida',
    convocados: membrosMock.map(m => m.id),
  },
  {
    id: 'a7',
    nome: 'Mutirão de limpeza',
    data: '2026-07-10',
    horaInicio: '09:00',
    local: 'Sede do grupo',
    tipo: 'Atividade externa',
    descricao: 'Mutirão de limpeza e organização da sede.',
    status: 'concluida',
    convocados: membrosMock.map(m => m.id),
  },
];

function gerarPresencas(): RegistroPresenca[] {
  const registros: RegistroPresenca[] = [];
  const padroes: Record<string, AttendanceStatus[]> = {
    a4: ['presente', 'justificada', 'presente', 'ausente', 'presente', 'presente', 'presente', 'presente', 'atrasado', 'presente', 'presente'],
    a5: ['presente', 'presente', 'presente', 'presente', 'presente', 'presente', 'presente', 'presente', 'presente', 'presente', 'ausente'],
    a6: ['presente', 'presente', 'presente', 'presente', 'presente', 'presente', 'ausente', 'presente', 'presente', 'presente', 'presente'],
    a7: ['presente', 'presente', 'presente', 'ausente', 'presente', 'presente', 'presente', 'presente', 'ausente', 'presente', 'presente'],
  };
  Object.entries(padroes).forEach(([atividadeId, statuses]) => {
    membrosMock.forEach((m, i) => {
      registros.push({ atividadeId, membroId: m.id, status: statuses[i] ?? 'presente' });
    });
  });
  return registros;
}

export const presencasMock: RegistroPresenca[] = gerarPresencas();
