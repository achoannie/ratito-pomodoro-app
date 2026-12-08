import { Image, type ImageStyle, type StyleProp } from 'react-native';

const ICONS = {
    strawberry: require('../../../assets/icons/strawberry.png'),
    heartFull: require('../../../assets/icons/heart_full.png'),
    heartSulk: require('../../../assets/icons/heart_sulk.png'),
    heartEmpty: require('../../../assets/icons/heart_empty.png'),
    menu: require('../../../assets/icons/menu.png'),
    check: require('../../../assets/icons/check.png'),
} as const;

export type IconName = keyof typeof ICONS;

type Props = { name: IconName; size?: number; style?: StyleProp<ImageStyle>; label?: string };

/**
 * Pixel icon. Uses React Native's own Image, so it can also sit inside
 * a <Text> like a letter (expo-image can't do that).
 * The image keeps its shape: `size` is the height, the width follows.
 */
export function Icon({ name, size = 16, style, label }: Props) {
    return (
        <Image
            source={ICONS[name]}
            style={[{ height: size, width: Math.round(size * aspect[name]) }, style]}
            resizeMode="contain"
            accessible={!!label}
            accessibilityLabel={label}
        />
    );
}

// width / height of each PNG (inline images need a real width on Android)
const aspect: Record<IconName, number> = {
    strawberry: 1,
    heartFull: 1,
    heartSulk: 1,
    heartEmpty: 1,
    menu: 36 / 32,
    check: 32 / 20,
};
