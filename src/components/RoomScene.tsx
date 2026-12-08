// goal: show the pet's room GIF for the current scene
import {StyleSheet, View} from "react-native";
import {Image} from "expo-image";
import {ROOMS, ROOM_SIZE, type Scene} from "@/rooms/rooms";
import {PETS, type PetId} from "@/pets/pets";
import {colors} from "@/theme/theme";

type Props = {
    petId: PetId;
    scene: Scene;
    /** max width available; the room never grows past its exported size (stays crisp) */
    maxWidth?: number;
};

export function RoomScene({petId, scene, maxWidth = ROOM_SIZE}: Props) {
    const room = ROOMS[petId];
    const size = Math.min(ROOM_SIZE, maxWidth);

    // no room drawn yet -> show the front-facing idle sprite instead
    if (!room) {
        return (
            <View style={[styles.fallback, {width: size, height: size}]}>
                <Image source={PETS[petId].gifs.idle} style={{width: 96, height: 96}} contentFit="contain"/>
            </View>
        );
    }

    return (
        <Image
            key={`${petId}-${scene}`}   // new key = GIF restarts cleanly when the scene changes
            source={room[scene]}
            style={{width: size, height: size, alignSelf: 'center'}}
            contentFit="fill"
            autoplay
        />
    );
}

const styles = StyleSheet.create({
    fallback: {
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderRadius: 16,
        borderColor: colors.arterialNocturne,
        backgroundColor: colors.siliconMist,
    },
});
