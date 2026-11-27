import type { Profile } from '../types/profile';
import portrait from '../assets/images/victor.webp';

/**
 * Dados pessoais exibidos na Home (Hero e Sobre) e no rodapé.
 *
 * Itens com `provisional: true` exibem o selo "Texto provisório" no site.
 * Ao substituir pelo seu texto definitivo, remova o `provisional: true`.
 *
 * Links vazios ('') não são exibidos.
 */
export const profile: Profile = {
  name: 'Victor Gabriel',

  photo: {
    src: portrait,
    alt: 'Foto de Victor Gabriel, de óculos e blazer preto, com os braços cruzados',
  },

  role: {
    text: 'Desenvolvimento de software e soluções digitais',
    provisional: true,
  },

  headline: {
    text: 'Transformo ideias em aplicações digitais claras, úteis e bem construídas.',
    provisional: true,
  },

  intro: {
    text: 'Este é o meu hub de projetos: um lugar para reunir os aplicativos que desenvolvo, os problemas que eles resolvem e as tecnologias que uso para construí-los.',
    provisional: true,
  },

  about: [
    {
      text: 'Tenho interesse em tecnologia, desenvolvimento de software e na criação de soluções digitais que facilitem o dia a dia das pessoas.',
      provisional: true,
    },
    {
      text: 'Escreva aqui uma apresentação mais completa: sua trajetória, como você trabalha e o que procura nos próximos projetos.',
      provisional: true,
    },
  ],

  interests: {
    provisional: true,
    items: ['Desenvolvimento web', 'Aplicativos', 'Interfaces e experiência do usuário', 'Automação de processos'],
  },

  stack: {
    provisional: true,
    groups: [
      { title: 'Linguagens', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
      { title: 'Frameworks e bibliotecas', items: ['React', 'Vite', 'React Router', 'Motion'] },
      { title: 'Ferramentas', items: ['Git', 'GitHub', 'GitHub Actions', 'VS Code'] },
    ],
  },

  skills: {
    provisional: true,
    items: ['Componentização de interfaces', 'Design responsivo', 'Acessibilidade', 'Organização de código'],
  },

  links: {
    github: '',
    linkedin: '',
    email: '',
  },
};
