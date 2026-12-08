import type { ComponentType } from 'react';
import { PontoEletronicoAjuda } from './pages/PontoEletronicoAjuda';
import { PontoMarcacaoAjuda } from './pages/PontoMarcacaoAjuda';
import { PontoDashboardAjuda } from './pages/PontoDashboardAjuda';
import { PontoRelatoriosAjuda } from './pages/PontoRelatoriosAjuda';
import { PontoHorasExcedidasAjuda } from './pages/PontoHorasExcedidasAjuda';
import { PontoExcedenteAjuda } from './pages/PontoExcedenteAjuda';
import { PontoExcedenteRemoverAjuda } from './pages/PontoExcedenteRemoverAjuda';

export interface HelpEntry {
  title: string;
  Content: ComponentType;
}

export const helpRegistry: Record<string, HelpEntry> = {
  '/ponto-eletronico': {
    title: 'Ponto Eletrônico – Marcações',
    Content: PontoEletronicoAjuda,
  },
  '/ponto-eletronico/dashboard': {
    title: 'Ponto Eletrônico – Dashboard',
    Content: PontoDashboardAjuda,
  },
  '/ponto-eletronico/relatorios': {
    title: 'Ponto Eletrônico · Relatórios',
    Content: PontoRelatoriosAjuda,
  },
  '/ponto-eletronico/horas-excedidas': {
    title: 'Ponto Eletrônico – Horas Excedidas',
    Content: PontoHorasExcedidasAjuda,
  },
  'ponto-eletronico:horas-excedidas': {
    title: 'Horas Excedidas – Lançar/Editar',
    Content: PontoExcedenteAjuda,
  },
  'ponto-eletronico:horas-excedidas-remover': {
    title: 'Horas Excedidas – Remover Ajuste',
    Content: PontoExcedenteRemoverAjuda,
  },
  'ponto-eletronico:marcacao': {
    title: 'Marcação – Inserir/Editar',
    Content: PontoMarcacaoAjuda,
  },
};

export function getHelp(key: string): HelpEntry | undefined {
  return helpRegistry[key];
}

export function hasHelp(key: string): boolean {
  return key in helpRegistry;
}
