import { Pressable, View, StyleSheet } from 'react-native';
import { Text } from './Text';
import { Icon } from '@/components/ratito/Icon';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox({ label, checked, onChange }: CheckboxProps) {
  return (
    <Pressable onPress={() => onChange(!checked)} style={styles.container}>
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked && <Icon name="check" size={10} />}
      </View>
      <Text size="md">{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  box: {},
  boxChecked: {},
});
