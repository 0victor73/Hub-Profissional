import { useEffect } from 'react';

const SITE = 'Hub Profissional';

/** Define o título da aba do navegador para a página atual. */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} · Victor Gabriel`;
  }, [title]);
}
