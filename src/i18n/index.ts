import { en, type Key } from './en';
import { nl } from './nl';
import { useLanguageStore, type Lang } from '@/state/useLanguageStore';

export type { Key, Lang };

const TEXTS: Record<Lang, Record<Key, string>> = { en, nl };

export const LANGUAGES: { id: Lang; label: string }[] = [
    { id: 'en', label: 'English' },
    { id: 'nl', label: 'Nederlands' },
];

type Values = Record<string, string | number>;

export function translateTo(lang: Lang, key: Key, values: Values = {}): string {
    let text: string = TEXTS[lang][key];
    for (const [blank, value] of Object.entries(values)) {
        text = text.replaceAll(`{${blank}}`, String(value));
    }
    return text;
}

export function useTranslate() {
    const lang = useLanguageStore((s) => s.lang);
    return (key: Key, values?: Values) => translateTo(lang, key, values);
}

export function translateNow(key: Key, values?: Values): string {
    return translateTo(useLanguageStore.getState().lang, key, values);
}