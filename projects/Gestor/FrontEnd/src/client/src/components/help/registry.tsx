import type { ComponentType } from 'react';
import { PontoEletronicoAjuda } from './pages/PontoEletronicoAjuda';
import { PontoMarcacaoAjuda } from './pages/PontoMarcacaoAjuda';
import { PontoDashboardAjuda } from './pages/PontoDashboardAjuda';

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
