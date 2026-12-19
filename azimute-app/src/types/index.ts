export type Role = 'admin' | 'chefe_secao' | 'chefe' | 'responsavel';

export type Secao = 'Lobinho' | 'Escoteiro' | 'Sênior' | 'Pioneiro';

export interface Usuario {
  id: string;
  nome: string;
  nomeGuerra: string;
  email: string;
  role: Role;
  funcao: string; // ex: "Chefe de Alcateia (Akela)"
  avatarSeed: string;
}

export type AttendanceStatus = 'presente' | 'ausente' | 'atrasado' | 'justificada' | null;

export interface Membro {
  id: string;
  nomeCompleto: string;
  nomeGuerra: string;
  secao: Secao;
  patrulha: string;
  dataNascimento: string; // DD/MM/AAAA
  registroUEB?: string;
  observacoesMedicas?: string;
  ativo: boolean;
  avatarSeed: string;
}

export type ActivityStatus = 'agendada' | 'concluida' | 'cancelada';
export type ActivityType =
  | 'Reunião semanal'
  | 'Atividade externa'
  | 'Acampamento'
  | 'Curso/Treinamento'
  | 'Evento distrital';

export interface Atividade {
  id: string;
  nome: string;
  data: string; // ISO yyyy-mm-dd
  horaInicio: string;
  horaFim?: string;
  local: string;
  tipo: ActivityType;
  descricao: string;
  status: ActivityStatus;
  convocados: string[]; // membro ids
}

export interface RegistroPresenca {
  atividadeId: string;
  membroId: string;
  status: AttendanceStatus;
  observacao?: string;
}
