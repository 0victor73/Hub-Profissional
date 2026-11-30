/** Texto que pode estar marcado como provisório até ser substituído. */
export interface EditableText {
  text: string;
  /** Quando `true`, a interface exibe um selo "Texto provisório". */
  provisional?: boolean;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Profile {
  name: string;
  /** Foto exibida na Hero. De preferência PNG/WebP com fundo transparente. */
  photo?: { src: string; alt: string };
  role: EditableText;
  headline: EditableText;
  intro: EditableText;
  about: EditableText[];
  interests: { items: string[]; provisional?: boolean };
  /** Tecnologias e ferramentas, agrupadas. */
  stack: { groups: SkillGroup[]; provisional?: boolean };
  skills: { items: string[]; provisional?: boolean };
  /** Links de contato. Deixe vazio ('') para ocultar. */
  links: {
    github: string;
    linkedin: string;
    /** Endereço completo do perfil (https://www.instagram.com/usuario/). */
    instagram: string;
    email: string;
    /** Número do WhatsApp com DDI e DDD, só dígitos (ex.: 5598999999999). */
    whatsapp: string;
  };
}
