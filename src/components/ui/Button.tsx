import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { cx } from '../../utils/cx';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: LucideIcon;
  iconPosition?: 'start' | 'end';
  /** Botão apenas com ícone: o texto vira rótulo acessível invisível. */
  iconOnly?: boolean;
  className?: string;
  children?: ReactNode;
}

type AsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    to?: never;
    href?: never;
    ref?: Ref<HTMLButtonElement>;
  };
type AsRouterLink = BaseProps & Omit<LinkProps, 'className' | 'children'> & { href?: never };
type AsAnchor = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
    to?: never;
    /** Abre em nova aba com rel seguro. Padrão: true para URLs http(s). */
    external?: boolean;
  };

export type ButtonProps = AsButton | AsRouterLink | AsAnchor;

/**
 * Botão base do Hub. Renderiza `<button>`, `<Link>` (com `to`) ou `<a>` (com `href`),
 * mantendo a mesma aparência.
 */
export function Button(props: ButtonProps) {
  const {
    variant = 'secondary',
    size = 'md',
    icon: Icon,
    iconPosition = 'start',
    iconOnly = false,
    className,
    children,
    ...rest
  } = props;

  const classes = cx(styles.button, styles[variant], styles[size], iconOnly && styles.iconOnly, className);
  const iconSize = size === 'lg' ? 20 : size === 'sm' ? 16 : 18;
  const iconEl = Icon ? <Icon size={iconSize} strokeWidth={2} aria-hidden="true" className={styles.icon} /> : null;

  const content = (
    <>
      {iconPosition === 'start' && iconEl}
      {children !== undefined && <span className={iconOnly ? 'visually-hidden' : styles.label}>{children}</span>}
      {iconPosition === 'end' && iconEl}
    </>
  );

  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link className={classes} {...(rest as Omit<AsRouterLink, keyof BaseProps>)}>
        {content}
      </Link>
    );
  }

  if ('href' in rest && rest.href !== undefined) {
    const { external, ...anchorProps } = rest as Omit<AsAnchor, keyof BaseProps>;
    const isExternal = external ?? /^https?:\/\//.test(anchorProps.href);
    return (
      <a className={classes} {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...anchorProps}>
        {content}
        {isExternal && <span className="visually-hidden"> (abre em nova aba)</span>}
      </a>
    );
  }

  const { type = 'button', ...buttonProps } = rest as Omit<AsButton, keyof BaseProps>;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
