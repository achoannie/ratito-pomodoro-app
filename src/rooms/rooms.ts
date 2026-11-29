import {ImageSourcePropType} from "react-native";
import {PetId} from "@/pets/pets";

export type Scene = 'focus' | 'rest' | 'pause';

/** One complete GIF per scene: the whole room + the pet, exported flat from Aseprite (330×330). */
export type Room = Record<Scene, ImageSourcePropType>;

export const ROOMS: Partial<Record<PetId, Room>> = {
    michi: {
        focus: require('../../assets/rooms/michi/michi_focus.gif'),
        pause: require('../../assets/rooms/michi/michi_pause.gif'),
        rest: require('../../assets/rooms/michi/michi_rest.gif'),
    },
    perrito: {
        focus: require('../../assets/rooms/perrito/perrito_pause.gif'), // TODO perrito_focus.gif
        pause: require('../../assets/rooms/perrito/perrito_pause.gif'),
        rest: require('../../assets/rooms/perrito/perrito_rest.gif'),
    },
}; // "Partial" means a new pet is allowed to have no room yet.

/** Exported size of every room GIF (110×110 canvas ×3). */
export const ROOM_SIZE = 330;
