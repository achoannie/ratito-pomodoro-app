import {ImageSourcePropType} from "react-native";
import {PetId} from "@/pets/pets";

export type Scene = 'focus' | 'rest' | 'pause';

export type Room = Record<Scene, ImageSourcePropType>;

export const ROOMS: Partial<Record<PetId, Room>> = {
    michi: {
        focus: require('../../assets/rooms/michi/michi_focus.gif'),
        pause: require('../../assets/rooms/michi/michi_pause.gif'),
        rest: require('../../assets/rooms/michi/michi_rest.gif'),
    },
    perrito: {
        focus: require('../../assets/rooms/perrito/perrito_focus.gif'),
        pause: require('../../assets/rooms/perrito/perrito_pause.gif'),
        rest: require('../../assets/rooms/perrito/perrito_rest.gif'),
    },
}; // "Partial" means a new pet is allowed to have no room yet.

export const ROOM_SIZE = 330;
