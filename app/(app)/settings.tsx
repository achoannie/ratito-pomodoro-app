import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '@/state/useAuthStore';
import { useSettingsStore } from '@/state/useSettingsStore';
import { usePetStore } from '@/state/usePetStore';
import { useTheme, useThemeStore } from '@/state/useThemeStore';
import { PETS } from '@/pets/pets';
import { THEME_IDS, THEMES } from '@/theme/themes';
import { useSounds } from '@/sound/useSound';
import { PixelButton } from '@/components/ratito/PixelButton';
import { ConfirmDialog } from '@/components/ratito/ConfirmDialog';
import { Icon } from '@/components/ratito/Icon';
import { MenuRow } from '@/components/ratito/MenuButton';
import { font, palette } from '@/theme/theme';
import { LANGUAGES, useTranslate } from '@/i18n';
import { useLanguageStore } from '@/state/useLanguageStore';

const LEVELS = [1, 2, 3, 4, 5];
const NAME_MAX = 20;

export default function Settings() {
    const insets = useSafeAreaInsets();
    const play = useSounds();
    const theme = useTheme();
    const { user, logout, updateName } = useAuthStore();
    const { muted, volume, toggleMute, setVolume, notificationsOn, toggleNotifications } = useSettingsStore();
    const setTheme = useThemeStore((s) => s.setTheme);
    const petId = usePetStore((s) => s.petId);
    const translate = useTranslate();
    const lang = useLanguageStore((s) => s.lang);
    const setLang = useLanguageStore((s) => s.setLang);
    const level = Math.round(volume * 5);

    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState('');
    const [nameError, setNameError] = useState<string | null>(null);
    const [askLogout, setAskLogout] = useState(false);

    // text drawn straight on the background follows the theme (light on night)
    const onBg = { color: theme.onBackground };
    const onBgSoft = { color: theme.onBackgroundSoft };

    const startEditing = () => {
        setDraft(user?.name ?? '');
        setNameError(null);
        setEditing(true);
    };

    const saveName = async () => {
        const name = draft.trim();
        if (name.length === 0) return setNameError(translate('settings.nameEmpty'));
        if (name.length > NAME_MAX) return setNameError(translate('settings.nameMax', { max: NAME_MAX }));
        try {
            await updateName(name);
            setEditing(false);
        } catch {
            setNameError(translate('settings.nameFailed'));
        }
    };

    const pickLevel = (n: number) => {
        setVolume(n / 5);
        play('start'); // a little preview of the new volume
    };

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
        >
            <MenuRow />
            <View style={styles.content}>
            <Text style={[styles.title, onBg]} accessibilityRole="header">{translate('settings.title')}</Text>

            {/* Account */}
            <Text style={[styles.section, onBg]}>{translate('settings.account')}</Text>
            <View style={styles.card}>
                <View style={styles.profileRow}>
                    {/* RAT-04 swaps this for your own photo */}
                    <Image source={PETS[petId].gifs.idle} style={styles.avatar} contentFit="contain" />
                    <View style={{ flex: 1 }}>
                        {editing ? (
                            <TextInput
                                value={draft}
                                onChangeText={(t) => { setDraft(t); setNameError(null); }}
                                onSubmitEditing={saveName}
                                autoFocus
                                maxLength={NAME_MAX + 4}
                                style={styles.nameInput}
                                accessibilityLabel={translate('settings.yourName')}
                                testID="name-input"
                                returnKeyType="done"
                            />
                        ) : (
                            <Text style={styles.name} numberOfLines={1} testID="profile-name">{user?.name ?? translate('settings.friend')}</Text>
                        )}
                        <Text style={styles.email} numberOfLines={1}>{user?.email}</Text>
                    </View>
                </View>
                {nameError && <Text style={styles.error}>{nameError}</Text>}
                <View style={styles.chipRow}>
                    {editing ? (
                        <>
                            <Chip label={translate('settings.cancel')} onPress={() => setEditing(false)} />
                            <Chip label={translate('settings.save')} onPress={saveName} strong />
                        </>
                    ) : (
                        <Chip label={translate('settings.editName')} onPress={startEditing} />
                    )}
                </View>
            </View>

            {/* Sounds */}
            <Text style={[styles.section, onBg]}>{translate('settings.sounds')}</Text>
            <View style={styles.card}>
                <View style={styles.row}>
                    <Text style={styles.label}>{translate('settings.soundEffect')}</Text>
                    <Toggle on={!muted} onPress={toggleMute} label={translate('settings.soundEffect')} />
                </View>
                <View style={[styles.row, muted && styles.faded]}>
                    <Text style={styles.label}>{translate('settings.volume')}</Text>
                    <View style={styles.berries}>
                        {LEVELS.map((n) => (
                            <Pressable
                                key={n}
                                onPress={() => pickLevel(n)}
                                disabled={muted}
                                hitSlop={4}
                                accessibilityRole="button"
                                accessibilityLabel={translate('settings.volumeLevel', { n })}
                                accessibilityState={{ selected: n <= level }}
                            >
                                <Icon name="strawberry" size={26} style={n > level ? styles.berryOff : undefined} />
                            </Pressable>
                        ))}
                    </View>
                </View>
            </View>

            {/* Notifications (RAT-03) */}
            <Text style={[styles.section, onBg]}>{translate('settings.notifications')}</Text>
            <View style={styles.card}>
                <View style={styles.row}>
                    <Text style={styles.label}>{translate('settings.reminders')}</Text>
                    <Toggle on={notificationsOn} onPress={toggleNotifications} label={translate('settings.reminders')} />
                </View>
                <Text style={styles.hint}>{translate('settings.remindersHint')}</Text>
            </View>

            {/* Color themes (RAT-06) */}
            <Text style={[styles.section, onBg]}>{translate('settings.themes')}</Text>
            <View style={[styles.card, styles.swatches]}>
                {THEME_IDS.map((id) => {
                    const selected = id === theme.id;
                    return (
                        <Pressable
                            key={id}
                            onPress={() => { setTheme(id); play('switchPet'); }}
                            role="radio"
                            aria-checked={selected}
                            accessibilityLabel={translate('settings.themeA11y', { label: translate(`theme.${id}`) })}
                            testID={`theme-${id}`}
                            style={styles.swatchWrap}
                        >
                            <View style={[styles.swatch, { backgroundColor: THEMES[id].swatch }, selected && styles.swatchOn]} />
                            <Text style={styles.swatchLabel}>{translate(`theme.${id}`)}</Text>
                        </Pressable>
                    );
                })}
                {/* more themes later */}
                <View style={styles.swatchWrap} accessibilityLabel={translate('settings.moreThemes')}>
                    <View style={[styles.swatch, styles.swatchMore]}>
                        <Text style={styles.more}>?</Text>
                    </View>
                    <Text style={styles.swatchLabel}>{translate('common.soon')}</Text>
                </View>
            </View>

            {/* Language (RAT-06) */}
            <Text style={[styles.section, onBg]}>{translate('settings.language')}</Text>
            <View style={[styles.card, styles.langs]}>
                {LANGUAGES.map((l) => {
                    const selected = l.id === lang;
                    return (
                        <Pressable
                            key={l.id}
                            onPress={() => { setLang(l.id); play('switchPet'); }}
                            role="radio"
                            aria-checked={selected}
                            accessibilityLabel={l.label}
                            testID={`lang-${l.id}`}
                            style={[styles.lang, selected && styles.langOn]}
                        >
                            <Text style={[styles.label, selected && styles.langTextOn]}>{l.label}</Text>
                        </Pressable>
                    );
                })}
            </View>

            {/* Coming soon */}
            <Text style={[styles.section, onBg]}>{translate('settings.comingSoon')}</Text>
            <View style={styles.card}>
                <SoonRow label={translate('settings.biometric')} soon={translate('common.soon')} last />
            </View>

            <PixelButton label={translate('settings.logout')} variant="danger" onPress={() => setAskLogout(true)} style={styles.logout} />
            <Text style={[styles.footer, onBgSoft]}>
                Ratito v0.6 <Icon name="heartFull" size={14} /> <Text style={styles.signature}>made with achoannie</Text>
            </Text>

            <ConfirmDialog
                visible={askLogout}
                title={translate('settings.logoutTitle')}
                message={translate('settings.logoutText', { name: PETS[petId].name })}
                confirmLabel={translate('settings.logout')}
                onCancel={() => setAskLogout(false)}
                onConfirm={() => { setAskLogout(false); void logout(); }}
            />
            </View>
        </ScrollView>
    );
}

/** Small grey button, like "edit name" in the Figma. */
function Chip({ label, onPress, strong }: { label: string; onPress: () => void; strong?: boolean }) {
    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={label}
            style={({ pressed }) => [styles.chip, strong && styles.chipStrong, pressed && { opacity: 0.7 }]}
        >
            <Text style={styles.chipText}>{label}</Text>
        </Pressable>
    );
}

/** Pill on/off switch (the native Switch looks different on every phone). */
function Toggle({ on, onPress, label }: { on: boolean; onPress: () => void; label: string }) {
    return (
        <Pressable
            onPress={onPress}
            role="switch"
            aria-checked={on}
            accessibilityLabel={label}
            hitSlop={6}
            style={[styles.toggle, on && styles.toggleOn]}
        >
            <View style={[styles.knob, { alignSelf: on ? 'flex-end' : 'flex-start' }]} />
        </Pressable>
    );
}

function SoonRow({ label, soon, last }: { label: string; soon: string; last?: boolean }) {
    return (
        <View style={[styles.row, !last && styles.divider]}>
            <Text style={[styles.label, styles.faded]}>{label}</Text>
            <Text style={styles.soon}>{soon}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1 }, // transparent: the theme background is in (app)/_layout
    content: { paddingHorizontal: 24, gap: 6, maxWidth: 480, width: '100%', alignSelf: 'center' },
    title: { ...font.header, fontSize: 32, textAlign: 'center', marginBottom: 8 },
    section: { ...font.bold, fontSize: 16, marginTop: 12, marginLeft: 2 },
    card: {
        backgroundColor: palette.card,
        borderRadius: 12,
        padding: 16,
        gap: 12,
        borderBottomWidth: 6,
        borderBottomColor: palette.cardShadow,
    },

    // account
    profileRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    avatar: { width: 64, height: 64 },
    name: { ...font.bold, fontSize: 20, color: palette.ink },
    nameInput: {
        ...font.body, fontSize: 18, color: palette.ink,
        backgroundColor: palette.chip, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6,
    },
    email: { ...font.small, fontSize: 16, color: palette.ink, textDecorationLine: 'underline', marginTop: 2 },
    error: { ...font.small, fontSize: 16, color: palette.danger },
    chipRow: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
    chip: { backgroundColor: palette.chip, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },
    chipStrong: { backgroundColor: palette.primary },
    chipText: { ...font.body, fontSize: 14, color: palette.inkSoft },

    // rows
    row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 36 },
    divider: { borderBottomWidth: 2, borderBottomColor: palette.chip, paddingBottom: 10 },
    label: { ...font.body, fontSize: 15, color: palette.ink },
    hint: { ...font.small, fontSize: 16, color: palette.inkSoft },
    faded: { opacity: 0.45 },
    berries: { flexDirection: 'row', gap: 2 },
    berryOff: { opacity: 0.35 },
    toggle: {
        width: 60, height: 28, borderRadius: 14, padding: 4,
        backgroundColor: palette.chip, borderBottomWidth: 4, borderBottomColor: palette.cardShadow,
    },
    toggleOn: { backgroundColor: palette.primary, borderBottomColor: palette.primaryDeep },
    knob: { width: 22, height: 16, borderRadius: 8, backgroundColor: palette.chipOn },
    soon: {
        ...font.small, fontSize: 16, color: palette.inkSoft,
        backgroundColor: palette.chip, borderRadius: 6, paddingHorizontal: 8, overflow: 'hidden',
    },

    // language: two big buttons, the chosen one pink like the toggles
    langs: { flexDirection: 'row', gap: 10 },
    lang: {
        flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 10,
        backgroundColor: palette.chip, borderBottomWidth: 4, borderBottomColor: palette.cardShadow,
    },
    langOn: { backgroundColor: palette.primary, borderBottomColor: palette.primaryDeep },
    langTextOn: { ...font.bold },

    // themes
    swatches: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 20 },
    swatchWrap: { alignItems: 'center', gap: 6 },
    swatch: {
        width: 56, height: 56, borderRadius: 10,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: 3, borderColor: 'transparent',
    },
    swatchOn: { borderColor: '#4A8FE7' }, // the blue ring from the Figma
    swatchMore: { backgroundColor: '#B48A9A' },
    more: { ...font.bold, fontSize: 22, color: palette.card },
    swatchLabel: { ...font.small, fontSize: 16, color: palette.inkSoft },

    logout: { marginTop: 28, alignSelf: 'stretch' },
    footer: { ...font.small, fontSize: 16, textAlign: 'center', marginTop: 14 },
    signature: { ...font.signature, fontSize: 18 }, // Kuchibue has no numbers, so only this part
});
