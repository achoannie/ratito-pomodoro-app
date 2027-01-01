import type { Lang } from '@/state/useLanguageStore';

/** What the pet says in its popup. One random line is picked, in the chosen language. */

export const MESSAGES = {
    en: {
        finished: [
            'You nailed it!',
            '{name} is so proud of you!',
            'Look at you go!',
            'Another one done, un ratito at a time.',
            '{name} did a happy little spin.',
        ],
        gaveUp: [
            "It's okay, {name} still loves you.",
            'Rest a bit and try again?',
            "{name} will wait for you.",
        ],
        focusDone: [
            'Focus round done! Ready for a break?',
            "{name} thinks you've earned a stretch.",
        ],
        breakDone: [
            "Break's over! Back to it?",
            '{name} is ready when you are.',
        ],
    },
    nl: {
        finished: [
            'Het is je gelukt!',
            '{name} is zo trots op je!',
            'Kijk jou eens gaan!',
            'Weer eentje klaar, un ratito per keer.',
            '{name} draait een blij rondje.',
        ],
        gaveUp: [
            'Geeft niet, {name} houdt nog steeds van je.',
            'Even rusten en dan opnieuw?',
            '{name} wacht op je.',
        ],
        focusDone: [
            'Focusronde klaar! Tijd voor een pauze?',
            '{name} vindt dat je even mag strekken.',
        ],
        breakDone: [
            'De pauze is voorbij! Weer aan de slag?',
            '{name} is er klaar voor als jij het bent.',
        ],
    },
} as const;

export type MessageKind = keyof typeof MESSAGES.en;

export function randomMessage(kind: MessageKind, name: string, lang: Lang = 'en'): string {
    const list = MESSAGES[lang][kind];
    const line = list[Math.floor(Math.random() * list.length)];
    return line.replaceAll('{name}', name);
}
