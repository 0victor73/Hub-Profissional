import { createContext, useContext } from 'react';

export interface SidebarContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export const SidebarContext = createContext<SidebarContextValue | null>(null);

/** Estado da sidebar (aberta/fechada). Use dentro de `<SidebarProvider>`. */
export function useSidebar(): SidebarContextValue {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error('useSidebar precisa ser usado dentro de <SidebarProvider>.');
  }
  return context;
}

export const SIDEBAR_ID = 'hub-sidebar';
