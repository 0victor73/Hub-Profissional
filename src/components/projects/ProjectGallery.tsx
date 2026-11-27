import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import type { ProjectImage as GalleryImage } from '../../types/project';
import { resolveAsset } from '../../utils/assets';
import { ProjectImage } from './ProjectImage';
import styles from './ProjectGallery.module.css';

interface ProjectGalleryProps {
  images: GalleryImage[];
  projectName: string;
}

/** Galeria em grade; cada imagem pode ser ampliada em um visualizador acessível (<dialog>). */
export function ProjectGallery({ images, projectName }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastIndexRef = useRef(0);

  const open = (index: number) => {
    lastIndexRef.current = index;
    setActiveIndex(index);
  };

  const close = useCallback(() => dialogRef.current?.close(), []);

  const go = useCallback(
    (delta: number) =>
      setActiveIndex((current) => {
        if (current === null) return current;
        const next = (current + delta + images.length) % images.length;
        lastIndexRef.current = next;
        return next;
      }),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) dialog.showModal();
  }, [activeIndex]);

  const onDialogClose = () => {
    setActiveIndex(null);
    triggerRefs.current[lastIndexRef.current]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (images.length < 2) return;
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };

  const active = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <ul className={styles.grid} role="list">
        {images.map((image, index) => (
          <li key={image.src} className={index === 0 ? styles.featured : undefined}>
            <figure className={styles.figure}>
              <button
                type="button"
                ref={(element) => {
                  triggerRefs.current[index] = element;
                }}
                className={styles.thumb}
                onClick={() => open(index)}
                aria-label={`Ampliar imagem: ${image.alt}`}
              >
                <ProjectImage
                  src={image.src}
                  alt=""
                  className={image.fit === 'cover' ? `${styles.thumbImage} ${styles.fill}` : styles.thumbImage}
                  objectPosition={image.fit === 'cover' ? image.position : undefined}
                />
                <span className={styles.zoom} aria-hidden="true">
                  <ZoomIn size={18} />
                </span>
              </button>
              {image.caption && <figcaption className={styles.caption}>{image.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={`Galeria de ${projectName}`}
        onClose={onDialogClose}
        onKeyDown={onKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {active && (
          <div className={styles.viewer}>
            <div className={styles.toolbar}>
              <p className={styles.counter} aria-live="polite">
                {activeIndex! + 1} de {images.length}
                {active.caption && <span className={styles.viewerCaption}> · {active.caption}</span>}
              </p>
              <button type="button" className={styles.control} onClick={close} autoFocus>
                <X size={20} aria-hidden="true" />
                <span className="visually-hidden">Fechar</span>
              </button>
            </div>

            <div className={styles.stage}>
              {images.length > 1 && (
                <button type="button" className={`${styles.control} ${styles.prev}`} onClick={() => go(-1)}>
                  <ChevronLeft size={22} aria-hidden="true" />
                  <span className="visually-hidden">Imagem anterior</span>
                </button>
              )}
              <img key={active.src} src={resolveAsset(active.src)} alt={active.alt} className={styles.full} />
              {images.length > 1 && (
                <button type="button" className={`${styles.control} ${styles.next}`} onClick={() => go(1)}>
                  <ChevronRight size={22} aria-hidden="true" />
                  <span className="visually-hidden">Próxima imagem</span>
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
