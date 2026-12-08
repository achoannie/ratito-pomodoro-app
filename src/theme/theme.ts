import type { TextStyle } from 'react-native';
import { PixelifySans_400Regular, PixelifySans_600SemiBold } from '@expo-google-fonts/pixelify-sans';

/**
 * The font FILES. Only used once, by useFonts() in app/_layout.tsx.
 * The key on the left becomes the font's name.
 */
export const fontFiles = {
    PixelifySans: PixelifySans_400Regular,
    PixelifySansBold: PixelifySans_600SemiBold,
    Rainyhearts: require('../../assets/fonts/rainyhearts.ttf'),
    PixelatedElegance: require('../../assets/fonts/pixelated-elegance.ttf'),
    Kuchibue: require('../../assets/fonts/kuchibue.ttf'),
};

/**
 * The font NAMES, by job. Use these in styles: `...font.body`.
 * (custom fonts ignore fontWeight on Android, so pick `bold` instead of fontWeight: 'bold')
 */
export const fonts = {
    body: 'PixelifySans',          // all normal text, buttons, digits
    bold: 'PixelifySansBold',      // names, emphasis
    small: 'Rainyhearts',          // hints, labels, errors (small text)
    header: 'PixelatedElegance',   // page + sheet titles, side menu
    signature: 'Kuchibue',        
} as const satisfies Record<string, keyof typeof fontFiles>;

// Pixelify Sans joins "fi" into one letter that reads like "A" -> turn that off everywhere
const NO_JOINED_LETTERS: TextStyle['fontVariant'] = ['no-common-ligatures'];

/**
 * Ready-made font styles, one per job. Spread them into a style:
 *   title: { ...font.header, fontSize: 34, color: palette.ink }
 */
export const font: Record<keyof typeof fonts, TextStyle> = {
    body: { fontFamily: fonts.body, fontVariant: NO_JOINED_LETTERS },
    bold: { fontFamily: fonts.bold, fontVariant: NO_JOINED_LETTERS },
    small: { fontFamily: fonts.small, fontVariant: NO_JOINED_LETTERS },
    header: { fontFamily: fonts.header, fontVariant: NO_JOINED_LETTERS },
    signature: { fontFamily: fonts.signature, fontVariant: NO_JOINED_LETTERS },
};

export const colors = {
    // bleu n brick
    arterialNocturne: '#890206',
    siliconMist: '#B4EBFF',
    plasticPorcelain: '#FEC0E9',

    bleachedFlax: '#F3E5BE',
    pomegranate: '#AE2831',
    petalGlitch: '#FE9BB8',
    // pinkie pie
    cinnabarMarrow: '#501028',
    vivacityOrchid: '#CE3B89',
    vaporPorcelain: '#FAC4E4',

    chlorophyllVoid: '#1B3100',
    tautOrchid: '#8A4078',

    berryInk: '#5A4146',   // the strawberry's outline color
    cream: '#FFF6E8',      // light tag background
}

// new pallete after figma wireframe
export const palette = {
    // background
    bgMint: '#DEFCFB',
    bgMintDeep: '#C9F2EE',   // bottom of the screen / mint shadow
    bgDot: '#C79AAB',        // polka dots

    // cards & text
    card: '#FFFDF7',
    cardShadow: '#C6A2AF',
    ink: '#7F3B2B',          // titles, big digits
    inkSoft: '#A0687C',      // labels, hints, button text
    chip: '#F9E9E9',         // segmented control, number boxes, "No" button
    chipOn: '#FFFFFF',

    // buttons: face + deep (the 3D bottom edge)
    primary: '#FFC9E5',
    primaryDeep: '#FF4171',
    resume: '#A6FFE5',
    resumeDeep: '#6EC1A9',
    resumeInk: '#773929',
    danger: '#EA5C80',
    dangerDeep: '#9A2F55',
    dangerInk: '#FFFDF7',

    // rewards
    strawberry: '#E8495F',
    heart: '#FF8FAA',        // Ratitude (full heart)
    heartSulk: '#B8C3D5',    // sulk heart (after giving up)
    heartEmpty: '#F3E3E8',   // not earned yet

    // pet accents
    michiPink: '#FFC9E5',
    michiOrange: '#F0866A',
    michiCharcoal: '#4A4652',
    perritoTan: '#D28328',
    perritoCream: '#FFE6BA',
    perritoTerracotta: '#C68E70',
    perritoTalavera: '#2F5D9E',
    perritoLeaf: '#6FA86A',
} as const;


export const textStyles = {
    title:   { ...font.header, fontSize: 28, color: colors.arterialNocturne },
    heading: { ...font.header, fontSize: 18, color: colors.arterialNocturne },
    body:    { ...font.body,   fontSize: 16, color: colors.arterialNocturne },
    caption: { ...font.small,  fontSize: 16, color: colors.arterialNocturne, opacity: 0.7 },
} as const;
