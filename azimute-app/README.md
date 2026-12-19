# Azimute — Gestão de Presença Escoteira

App mobile (Android + iOS) para controle de chamada e presença de grupos escoteiros, construído em **React Native + Expo + TypeScript**, consolidando as duas referências em PDF enviadas.

---

## 1. Análise dos PDFs

**PDF A** ("Captura de tela...", tema escuro, verde neon, chamada `21:39`): protótipo mais avançado — tem tela de Ajustes com dados de conta, "Sobre o Azimute", uma seção de Estatísticas rica (frequência por seção + individual), tela de chamada com busca/filtro e toggle "Todos presentes", modal de detalhe da chamada concluída, formulário de nova atividade simples.

**PDF B** ("activities-list", tema claro, verde escoteiro, chamada `9:41`, app "Bússola/AZIMUTE — UEB Região de São Paulo"): fluxo mais completo em *dados de negócio* — cadastro de membro rico (nome completo, nome de guerra, data de nascimento, seção/ramo, patrulha, observações médicas/alergias, toggle "membro ativo no ciclo", foto), tela de chamada com 5 estados por toque rápido (P/F/J/A/Observação), histórico individual com 4 métricas (presenças/ausências/justificadas/atrasos), abas "Próximas/Anteriores" em Atividades, dashboard inicial com "Frequência de atenção".

| Elemento | Decisão | Motivo |
|---|---|---|
| Tema visual (escuro + verde) | ✅ Manter (do PDF A) | Mais moderno, alto contraste, adequado a uso noturno em acampamento/campo |
| Cadastro de membro completo | ✅ Manter (do PDF B) | Campos são regra de negócio real (idade, seção, saúde) — não dá para simplificar |
| Chamada com 5 estados (P/F/J/A) | 🔄 Combinar | Estados do PDF B + busca/"marcar todos presentes" do PDF A |
| Abas Próximas/Anteriores | ✅ Manter (do PDF B) | Organização mais clara que lista única |
| Dashboard com alerta de frequência baixa | 🔄 Combinar | Limiar do PDF A (60%) exibido com o layout de card do PDF B |
| "Weber Região de São Paulo" no login | ❌ Descartar / substituído | Trocado por **"Criado por Ana Gabriela • 2026"**, conforme instrução explícita |
| Tipos de usuário (Admin, Chefe de Seção, Chefe, Responsável) | ➕ Adicionar | Citados nos PDFs ("Chefe/Responsável", "Administrador") mas sem matriz de permissão explícita — modelamos a mais conservadora plausível (ver §Permissões) |
| Exportar Excel / Backup em nuvem | 🟡 Melhorar | Presentes só como itens de menu no PDF A; mantidos como **entradas de UI não funcionais** (ver Pendências) — não inventamos a lógica de exportação real |

---

## 2. Arquitetura

```
App.tsx
src/
  theme/        → tokens de cor, tipografia, espaçamento (design system)
  types/        → modelos de domínio (Membro, Atividade, RegistroPresenca...)
  data/         → mockData.ts — ÚNICA fonte de dados fictícios do projeto
  context/      → AppContext.tsx — camada de "serviço": login, CRUD, permissões,
                  cálculo de estatísticas. Telas nunca tocam mockData.ts direto.
  navigation/   → RootNavigator (Login ↔ App) + MainTabs (5 abas + stacks internas)
  components/   → ui.tsx — Button, Card, Badge, FormField, SearchBar, EmptyState...
  screens/      → 11 telas
```

Trocar os mocks por uma API real exige mudar **apenas** `AppContext.tsx` (as funções `login`, `addMembro`, `setPresenca` etc. viram `fetch`/`axios`) — nenhuma tela precisa mudar.

## 3. Stack

- **Expo + React Native 0.74** — cross-platform Android/iOS com um único código-fonte, hot reload, e caminho direto para build via EAS.
- **TypeScript** — tipagem do domínio (evita, por ex., salvar presença com status inválido).
- **React Navigation** (bottom-tabs + native-stack) — navegação nativa, gestos de voltar nativos em iOS.
- **@expo/vector-icons** — ícones sem dependência de assets extras.
- Sem Redux: o volume de estado é pequeno o suficiente para Context + hooks, mantendo o projeto mais simples de manter.

## 4. Telas implementadas

1. **Login** — validação, mostrar/ocultar senha, loading, erro de autenticação, "Criado por Ana Gabriela • 2026"
2. **Início** — métricas, próxima atividade, atividades recentes, alerta de frequência baixa
3. **Membros** — busca, filtro por seção, lista com % de frequência
4. **Novo membro** — formulário completo com validação
5. **Perfil do membro** — hierarquia nome completo → apelido → seção/patrulha, métricas, histórico, observações médicas
6. **Atividades** — abas Próximas/Anteriores
7. **Nova atividade** — formulário completo
8. **Detalhe da atividade** — agendada (botão "Fazer chamada") ou concluída (resumo + lista)
9. **Chamada** — toque rápido P/F/J/A, "marcar todos presentes", busca, contador ao vivo
10. **Estatísticas** — frequência geral, por seção, individual (ordenado, com cor de alerta)
11. **Ajustes** — conta, permissões, "sobre", sair

## 5. Funcionalidades

- Autenticação mock com estado de loading/erro
- CRUD de membros e atividades (em memória)
- Registro de presença por atividade com 4 estados + edição posterior
- Cálculo dinâmico de frequência (geral, por seção, por indivíduo)
- Permissões por papel (ver tabela abaixo)
- Estados de vazio, carregamento, erro e confirmação em todas as listas/formulários

## 6. Permissões (papel do usuário)

| Ação | Admin | Chefe de Seção | Chefe | Responsável |
|---|---|---|---|---|
| Gerenciar membros | ✅ | ✅ | ❌ | ❌ |
| Criar atividades | ✅ | ✅ | ✅ | ❌ |
| Fazer chamada | ✅ | ✅ | ✅ | ❌ |
| Usuários autorizados | ✅ | ✅ | ❌ | ❌ |

O usuário mock logado é **Chefe de Seção** (papel visto no PDF A, "Olá, Ana" / "Chefe/Responsável").

## 7. Dados mockados

Todos em `src/data/mockData.ts`: 11 membros (nomes e patrulhas extraídos literalmente dos PDFs), 7 atividades, histórico de presença gerado para as 4 atividades concluídas. Nenhum dado fictício está espalhado em componentes de tela.

## 8. Pendências (dependem de backend real)

- Autenticação real (hoje qualquer e-mail + senha com 4+ caracteres entra)
- Persistência entre sessões (hoje tudo é perdido ao fechar o app — próximo passo natural é `AsyncStorage` ou API)
- Exportação de planilha Excel e backup em nuvem (itens de menu presentes, sem lógica)
- Upload de foto de membro
- Recuperação de senha real (hoje mostra apenas uma mensagem)
- Notificações push de atividades próximas

## Como rodar

```bash
npm install
npx expo start
```
Abra no Expo Go (Android/iOS) ou emulador. Requer Node 18+.
