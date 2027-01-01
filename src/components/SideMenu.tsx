import {Href, router} from "expo-router";
import { useRef, useEffect} from "react";
import {colors, font, textStyles} from "@/theme/theme";
import { Image } from 'expo-image';
import {StyleSheet, Animated, Modal, Pressable, View, Platform, ImageSourcePropType, Text, Linking} from "react-native";

import {useSafeAreaInsets} from "react-native-safe-area-context";
import { useTranslate, type Key } from "@/i18n";
const WIDTH = 240;

const dummyIcon = require("../../assets/icons/strawberry.png");
const GITHUB_URL = 'https://github.com/achoannie';

export const MENU_ITEMS: {label: Key, icon: ImageSourcePropType, href: Href, wip?: boolean}[] =[
    { label: 'menu.focus', icon: dummyIcon, href: '/' },
    { label: 'menu.profile', icon: dummyIcon, href: '/profile', wip: true },
    { label: 'menu.shelter', icon: dummyIcon, href: '/shelter', wip: true },
    { label: 'menu.friends', icon: dummyIcon, href: '/friends', wip: true },
    { label: 'menu.settings', icon: dummyIcon, href: '/settings' },
]
interface SideMenuProps {
    open: boolean;
    onClose: () => void;
}

export function SideMenu({open, onClose}: SideMenuProps) {
    const insets = useSafeAreaInsets();
    const translate = useTranslate();
    const x = useRef(new Animated.Value(-WIDTH)).current;
    useEffect(() => {
        Animated.timing(x, {
            toValue: open ? 0 : -WIDTH,
            duration: 260,
            useNativeDriver: Platform.OS !== 'web',
        }).start();
    }, [open, x]);

    const go = (href: Href) => {
        onClose();
        router.navigate(href);
    };
    return (
        <Modal visible={open} transparent animationType={"fade"} onRequestClose={onClose}>
            <Pressable style={styles.scrim} onPress={onClose} testID='menu-scrim' />
            <View style={[styles.panel, { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 16 }]}>
                {MENU_ITEMS.map((item) => (
                    <Pressable key={item.label} onPress={() => go(item.href)} style={styles.item}>
                        <Image source={item.icon} style={styles.icon} contentFit="contain" />
                        <Text style={textStyles.heading}>{translate(item.label)}{item.wip ? ` ${translate('menu.wip')}` : ''}</Text>
                    </Pressable>

                ))}
            <Pressable
                onPress={() => Linking.openURL(GITHUB_URL)}
                accessibilityRole="link"
                accessibilityLabel={translate('menu.github')}
                style={({ pressed }) => [styles.signatureLink, pressed && { opacity: 0.6 }]}
            >
                <Image source={require('../../assets/icons/signature.png')} style={styles.signatureImage} contentFit="contain" />
            </Pressable>
            </View>
        </Modal>
        
    )
}
const styles = StyleSheet.create({
    scrim: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(74,59,51,0.25)' },
    panel: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        width: WIDTH,
        paddingHorizontal: 24,
        gap: 8,
        backgroundColor: colors.bleachedFlax,
        borderRightWidth: 2,
        borderColor: colors.arterialNocturne,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingVertical: 12,
    },
    icon: { width: 16, height: 16 },

    signature: { ...font.signature, textAlign: 'center', marginTop: 16 },
    signatureLink: { marginTop: 'auto', alignSelf: 'center' },
    signatureImage: { width: 132, height: 51 }, 
});