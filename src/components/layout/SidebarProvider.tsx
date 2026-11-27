import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { SidebarContext, type SidebarContextValue } from '../../hooks/useSidebar';

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const open = useCallback(() => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    // Devolve o foco a quem abriu a sidebar (ex.: botão de menu).
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (target && document.contains(target)) requestAnimationFrame(() => target.focus());
  }, []);

  const toggle = useCallback(() => (isOpen ? close() : open()), [isOpen, open, close]);

  // Fecha ao navegar para outra página.
  useEffect(() => {
    setIsOpen(false);
    returnFocusRef.current = null;
  }, [location.pathname, location.search]);

  // Fecha com a tecla Esc.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, close]);

  // Bloqueia a rolagem do conteúdo enquanto o menu está aberto.
  useEffect(() => {
    document.body.classList.toggle('is-scroll-locked', isOpen);
    return () => document.body.classList.remove('is-scroll-locked');
  }, [isOpen]);

  const value = useMemo<SidebarContextValue>(
    () => ({ isOpen, open, close, toggle }),
    [isOpen, open, close, toggle],
  );

  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}
