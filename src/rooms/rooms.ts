import {ImageSourcePropType} from "react-native";
import {PetId} from "@/pets/pets";

export type Scene = 'focus' | 'rest' | 'pause';

export type Room = {
    size: number;
    below: RoomLayer[];
    above: RoomLayer[];
    pet: Record<Scene, ImageSourcePropType>;
}

export type RoomLayer = {
    key: string;
    source: ImageSourcePropType,
    // Coming feature: when decor is available
    unlock?: string;
    showIn?: Scene[];
}

const michi: Room = {
    size: 330,
    below: [
        { key: 'room_base', source: require('../../assets/rooms/michi/room_base.png') },
        { key: 'blind', source: require('../../assets/rooms/michi/blind.png') },
        { key: 'door', source: require('../../assets/rooms/michi/door.png') },
        { key: 'decor_rug', source: require('../../assets/rooms/michi/decor_rug.png'), unlock: 'rug' },
        { key: 'decor_plant', source: require('../../assets/rooms/michi/decor_plant.png'), unlock: 'plant' },
        // during focus the book is inside michi_focus_book.gif, so the still one hides
        { key: 'book', source: require('../../assets/rooms/michi/book.png'), showIn: ['pause', 'rest'] },
        { key: 'mouse_toy', source: require('../../assets/rooms/michi/mouse_toy.png') },
        { key: 'pillow_flw_ylw', source: require('../../assets/rooms/michi/pillow_flw_ylw.png') },
        { key: 'pillow_orange', source: require('../../assets/rooms/michi/pillow_orange.png') },
        { key: 'box_back', source: require('../../assets/rooms/michi/box_back.png') },
    ],
    above: [
        { key: 'box_front', source: require('../../assets/rooms/michi/box_front.png') },
    ],
    pet: {
        focus: require('../../assets/rooms/michi/michi_focus_book.gif'),
        rest: require('../../assets/rooms/michi/michi_rest.gif'),
        pause: require('../../assets/rooms/michi/michi_pause.gif'),
    },

}

export const ROOMS: Partial<Record<PetId, Room>> = { michi, }; //"Partial" means Perrito is allowed to have no room yet.