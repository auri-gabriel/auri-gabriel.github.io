import en from '../i18n/locales/en.json';
import pt from '../i18n/locales/pt.json';
import skillsEn from '../i18n/locales/skills.en.json';
import skillsPt from '../i18n/locales/skills.pt.json';

export const locales = ['en', 'pt'] as const;
export type Locale = (typeof locales)[number];

const content = { en, pt } as const;
const skills = { en: skillsEn.skills, pt: skillsPt.skills } as const;

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getContent(locale: Locale) {
  return content[locale];
}

export function getSkills(locale: Locale) {
  return skills[locale];
}

export const site = {
  name: 'Auri Gabriel',
  fullName: 'Auri Gabriel Castro de Melo',
  url: 'https://aurigabriel.com',
  sameAs: [
    'https://github.com/auri-gabriel',
    'https://linkedin.com/in/auri-gabriel',
    'https://mastodon.social/@auri_gabriel',
  ],
};

export const metadata = {
  en: {
    title: 'Auri Gabriel — Software Engineer',
    description:
      'Auri Gabriel is a software engineer working on e-commerce systems, web platforms, and thoughtful digital experiences.',
    locale: 'en_US',
  },
  pt: {
    title: 'Auri Gabriel — Engenheiro de Software',
    description:
      'Auri Gabriel é engenheiro de software e trabalha com sistemas de e-commerce, plataformas web e experiências digitais.',
    locale: 'pt_BR',
  },
} as const;
