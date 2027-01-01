import {StyleSheet, View} from "react-native";
import ComingSoon from "@/components/ratito/ComingSoon";
import { useTranslate } from "@/i18n";

export default function Profile() {
    const translate = useTranslate();
    return (
        <View style={styles.container}>
            <ComingSoon menu message={translate('soon.profile')}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    text: { textAlign: 'center' },
    gif: { width: 200, height: 200 },
})