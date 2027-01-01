import { useState } from 'react';
import {Pressable, StyleSheet, View, Text as RNText} from 'react-native';
import { Link, router} from 'expo-router';
import { useAuthStore } from '@/state/useAuthStore';
import { InputField } from '@/components/primitives';
import { StyledButton } from '@/components/StyledButton';
import { Stack, Text } from '@/components/primitives';
import { useTranslate } from '@/i18n';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading, devLogin } = useAuthStore();
  const translate = useTranslate();

  const handleLogin = async () => {
    setError('');
    try {
      await login(email, password);
      router.replace('/');
    } catch {
      setError(translate('login.failed'));
    }
  };

  return (
    <View style={styles.container}>
      <Stack gap="lg" padding="lg">
        <Text size="xl" weight="bold" align="center">{translate('login.title')}</Text>
        <InputField
          label={translate('login.email')}
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          testID="email-input"
        />
        <InputField
          label={translate('login.password')}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          testID="password-input"
          error={error !== '' ? error : undefined}
        />
        <StyledButton
          label={translate('login.button')}
          onPress={handleLogin}
          isLoading={isLoading}
          testID="login-button"
        />
        <Link href="/register" style={styles.link} testID="to-register">
          {translate('login.toRegister')}
        </Link>
        <Link href="/forgot-password" style={styles.link} testID="forgot-password">
          {translate('login.forgotPassword')}
        </Link>
        <Link href="/forgot-username" style={styles.link} testID="forgot-username">
          {translate('login.forgotUsername')}
        </Link>
        {__DEV__ && (
            <Pressable onPress={() => {
              devLogin();
              router.replace('/');
            }}>
              <RNText style={styles.link}>{translate('login.skip')}</RNText>
            </Pressable>
        )}
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  link: {textAlign: "center", textDecorationLine: 'underline'}
});
