export const MESSAGES = {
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
} as const;

export type MessageKind = keyof typeof MESSAGES;

export function randomMessage(kind: MessageKind, name: string): string {
    const list = MESSAGES[kind];
    const line = list[Math.floor(Math.random() * list.length)];
    return line.replaceAll('{name}', name);
}