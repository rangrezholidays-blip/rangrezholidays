import type { ForeignLocale } from '../../lib/i18n';
import type { LocaleContent } from './types';
import { DE } from './de';
import { FR } from './fr';
import { ES } from './es';

export const LOCALE_CONTENT: Record<ForeignLocale, LocaleContent> = { de: DE, fr: FR, es: ES };
export type { LocaleContent, LocalizedTour } from './types';
