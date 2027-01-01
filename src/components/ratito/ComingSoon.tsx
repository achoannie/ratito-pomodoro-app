import {StyleSheet, View, Text} from "react-native";
import {RText} from "@/components/ratito/RText";
import {Image} from "expo-image";
import {Href, Link} from "expo-router";
import {MenuRow} from "@/components/ratito/MenuButton";
import { useTranslate } from "@/i18n";

export default function ComingSoon({message, backHref, menu = false}: {message: string; backHref?: Href; menu?: boolean}) {
    const translate = useTranslate();
    const under_construction = require("../../../assets/temporaries/pikachuunderconstruction.gif");
    return (
        <View style={styles.page}>
            {menu && <MenuRow />}
        <View style={styles.container}>
            <RText variant="caption" style={styles.text}>{message}</RText>
            <Image source={(under_construction)} style={styles.gif} contentFit="contain" />
            {backHref !== undefined && (
                <Link href={backHref} style={styles.back}>
                    ✩₊˚୨☆ <Text style={styles.underline}>{translate('common.back')}</Text> ☆୧˚₊✩
                </Link>
            )}
        </View>
        </View>
    )
}


const styles = StyleSheet.create({
    page: { flex: 1, alignSelf: 'stretch' },
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    text: { textAlign: 'center' },
    gif: { width: 200, height: 200 },
    back: {marginTop: 8},
    underline: {textDecorationLine: 'underline'}
})