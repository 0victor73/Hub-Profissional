import { useId } from 'react';
import { Search, X } from 'lucide-react';
import styles from './ProjectSearch.module.css';

interface ProjectSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function ProjectSearch({ value, onChange, placeholder = 'Buscar por nome, descrição ou tecnologia…' }: ProjectSearchProps) {
  const id = useId();

  return (
    <div className={styles.search} role="search">
      <label htmlFor={id} className="visually-hidden">
        Buscar projetos
      </label>
      <Search size={20} className={styles.icon} aria-hidden="true" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={styles.input}
        autoComplete="off"
        spellCheck={false}
      />
      {value && (
        <button type="button" className={styles.clear} onClick={() => onChange('')}>
          <X size={16} aria-hidden="true" />
          <span className="visually-hidden">Limpar busca</span>
        </button>
      )}
    </div>
  );
}
