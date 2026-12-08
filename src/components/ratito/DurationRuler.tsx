import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { palette } from '@/theme/theme';

type Props = {
    value: number;
    min: number;
    max: number;
    step: number;
    onChange: (value: number) => void;
};

const TICK = 14; // px between two ticks
const MAJOR_EVERY = 5; // every 5th tick is taller

/**
 * Forest-style ruler: drag sideways, the tick under the centre line is the value.
 */
export function DurationRuler({ value, min, max, step, onChange }: Props) {
    const scroll = useRef<ScrollView>(null);
    const snapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    // ignore scroll events until the ruler is placed on `value`, and after it's gone:
    // mounting / unmounting can fire a scroll to x = 0, which would read as the minimum
    const ready = useRef(false);
    const alive = useRef(true);
    const [width, setWidth] = useState(0);
    const count = Math.round((max - min) / step) + 1;

    const indexOf = (v: number) => Math.round((v - min) / step);

    // put the ruler on the current value once we know our width
    useEffect(() => {
        if (width === 0) return;
        scroll.current?.scrollTo({ x: indexOf(value) * TICK, animated: false });
        const t = setTimeout(() => { ready.current = true; }, 100);
        // only when the width is first known: scrolling itself changes `value`
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [width]);

    useEffect(() => () => {
        alive.current = false;
        if (snapTimer.current) clearTimeout(snapTimer.current);
    }, []);

    const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

    const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
        if (!ready.current || !alive.current) return;
        const x = e.nativeEvent.contentOffset.x;
        const i = Math.min(count - 1, Math.max(0, Math.round(x / TICK)));
        const next = min + i * step;
        if (next !== value) onChange(next);

        // web has no snapping: when the scrolling stops, slide to the nearest tick
        if (snapTimer.current) clearTimeout(snapTimer.current);
        snapTimer.current = setTimeout(() => {
            scroll.current?.scrollTo({ x: i * TICK, animated: true });
        }, 120);
    };

    return (
        <View style={styles.wrap} onLayout={onLayout}>
            {width > 0 && (
                <ScrollView
                    ref={scroll}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    onScroll={onScroll}
                    scrollEventThrottle={16}
                    snapToInterval={TICK}
                    decelerationRate="fast"
                    // half a screen of empty space on each side, so the first and last tick can reach the centre
                    contentContainerStyle={{ paddingHorizontal: width / 2 - TICK / 2 }}
                >
                    {Array.from({ length: count }, (_, i) => (
                        <View key={i} style={styles.slot}>
                            <View style={[styles.tick, i % MAJOR_EVERY === 0 && styles.major]} />
                        </View>
                    ))}
                </ScrollView>
            )}
            <View pointerEvents="none" style={styles.centre} />
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { height: 36, justifyContent: 'center' },
    slot: { width: TICK, height: 36, alignItems: 'center', justifyContent: 'center' },
    tick: { width: 2, height: 12, borderRadius: 1, backgroundColor: palette.inkSoft, opacity: 0.5 },
    major: { height: 18, opacity: 0.9 },
    centre: {
        position: 'absolute',
        left: '50%',
        marginLeft: -2,
        width: 4,
        height: 28,
        borderRadius: 2,
        backgroundColor: palette.ink,
    },
});