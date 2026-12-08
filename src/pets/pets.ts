import type { ImageSourcePropType } from 'react-native';

/** Front-facing sprites, shown in the notice window (96x96 = 32x32 x3). */
export type Mood = 'idle' | 'happy' | 'sad';
type Pet = {name: string, gifs: Record<Mood, ImageSourcePropType>}

export const PETS = {
    perrito: {
        name: 'Perrito',
        gifs: {
            idle: require('../../assets/pets/perrito/perrito_idle.gif'),
            happy: require('../../assets/pets/perrito/perrito_happy.gif'),
            sad: require('../../assets/pets/perrito/perrito_idle.gif'), // TODO perrito_sad.gif
        },
    },
    michi: {
        name: 'Michi',
        gifs: {
            idle: require('../../assets/pets/michi/michi_idle.gif'),
            happy: require('../../assets/pets/michi/michi_happy.gif'),
            sad: require('../../assets/pets/michi/michi_idle.gif'), // TODO michi_sad.gif
        },
    },
} satisfies Record<string, Pet>;

export type PetId = keyof typeof PETS;
export const PET_IDS = Object.keys(PETS) as PetId[];
