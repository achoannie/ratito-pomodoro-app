import { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, View } from 'react-native';
import { Image } from 'expo-image';
import { heartsView, type PetBond } from '@/state/useProgress';

const heartFull = require('../../../assets/icons/heart_full.png');
const heartSulk = require('../../../assets/icons/heart_sulk.png');
const heartEmpty = require('../../../assets/icons/heart_empty.png');

type Kind = 'pink' | 'sulk' | 'empty';

function WavingHeart({ kind, delay }: { kind: Kind; delay: number }) {
    const bob = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        if (kind !== 'pink') return; // only happy hearts wave
        const native = Platform.OS !== 'web';
        const wave = Animated.loop(
            Animated.sequence([
                Animated.delay(delay),
                Animated.timing(bob, { toValue: 1, duration: 600, easing: Easing.inOut(Easing.sin), useNativeDriver: native }),
                Animated.timing(bob, { toValue: 0, duration: 600, easing: Easing.inOut(Easing.sin), useNativeDriver: native }),
                Animated.delay(1200),
            ]),
        );
        wave.start();
        return () => wave.stop();
    }, [kind, delay, bob]);
    const translateY = bob.interpolate({ inputRange: [0, 1], outputRange: [0, -4] });
    const source = kind === 'pink' ? heartFull : kind === 'sulk' ? heartSulk : heartEmpty;

    return (
        <Animated.View style={{ transform: [{ translateY }] }}>
            <Image source={source} style={{ width: 32, height: 32 }} />
        </Animated.View>
    );
}

/** Pink hearts first, then sulk hearts, then empty ones. */
export function Hearts({ bond }: { bond: PetBond }) {
    const { pink, sulk, empty } = heartsView(bond);
    const kinds: Kind[] = [
        ...Array<Kind>(pink).fill('pink'),
        ...Array<Kind>(sulk).fill('sulk'),
        ...Array<Kind>(empty).fill('empty'),
    ];
    return (
        <View style={{ flexDirection: 'row', gap: 4 }} accessibilityLabel={`${pink} hearts, ${sulk} sulking`}>
            {kinds.map((kind, i) => (
                <WavingHeart key={i} kind={kind} delay={i * 200} />
            ))}
        </View>
    );
}