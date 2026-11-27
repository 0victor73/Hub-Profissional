import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { resolveAsset } from '../../utils/assets';
import { cx } from '../../utils/cx';
import styles from './ProjectImage.module.css';

interface ProjectImageProps {
  src?: string;
  alt: string;
  className?: string;
  /** Carregamento imediato (use para a imagem principal visível no topo). */
  priority?: boolean;
  sizes?: string;
  /** Parte da imagem que fica visível quando ela é cortada (CSS object-position). */
  objectPosition?: string;
}

/**
 * Imagem de projeto com lazy loading e um fallback visual quando o arquivo
 * não existe ou não foi cadastrado.
 */
export function ProjectImage({ src, alt, className, priority = false, objectPosition }: ProjectImageProps) {
  const [failed, setFailed] = useState(false);
  const resolved = resolveAsset(src);

  if (!resolved || failed) {
    return (
      <div className={cx(styles.fallback, className)} role="img" aria-label={alt}>
        <ImageOff size={28} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={resolved}
      alt={alt}
      className={cx(styles.image, className)}
      style={objectPosition ? { objectPosition } : undefined}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
    />
  );
}
