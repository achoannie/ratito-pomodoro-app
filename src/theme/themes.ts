export type ThemeId = 'mint' | 'pink' | 'night';

export type Theme = {
    id: ThemeId;
    label: string;
    background: number;
    backgroundColor: string;
    swatch: string;
    onBackground: string;
    onBackgroundSoft: string;
    dark: boolean;
};

export const THEMES: Record<ThemeId, Theme> = {
    mint: {
        id: 'mint',
        label: 'mint polka',
        background: require('../../assets/backgrounds/mint-gradient-polka.jpg'),
        backgroundColor: '#E0FDFB',
        swatch: '#E3FCFA',
        onBackground: '#7F3B2B',
        onBackgroundSoft: '#A0687C',
        dark: false,
    },
    pink: {
        id: 'pink',
        label: 'pink stars',
        background: require('../../assets/backgrounds/pink-gradient-stars.jpg'),
        backgroundColor: '#FFC8CD',
        swatch: '#F7C6D6',
        onBackground: '#7F3B2B',
        onBackgroundSoft: '#9A5A70',
        dark: false,
    },
    night: {
        id: 'night',
        label: 'night',
        background: require('../../assets/backgrounds/night-gradient-stars.jpg'),
        backgroundColor: '#3E2F45',
        swatch: '#685558',
        onBackground: '#FBE9F2',
        onBackgroundSoft: '#DCC3D3',
        dark: true,
    },
};
export const THEME_IDS = Object.keys(THEMES) as ThemeId[];
