// screens/LoginScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const PURPLE = '#8E2BFF';

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const handleLogin = () => {
    navigation.replace('Main');
  };

  const handleGoToCreateAccount = () => {
    navigation.navigate('CreateAccount');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: undefined })}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.appTitle}>BTV Mental Health</Text>

          {/* Bloco de login bem “amarrado” */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Entre na sua conta</Text>
            <Text style={styles.sectionSubtitle}>
              Use seu e-mail e senha para acessar o app.
            </Text>

            <TextInput
              placeholder="email@dominio.com"
              placeholderTextColor="#A7A7A7"
              style={styles.input}
              keyboardType="email-address"
            />
            <TextInput
              placeholder="senha"
              placeholderTextColor="#A7A7A7"
              style={styles.input}
              secureTextEntry
            />

            <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
              <Text style={styles.primaryButtonText}>Entrar</Text>
            </TouchableOpacity>
          </View>

          {/* Linha de criar conta logo abaixo */}
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Não tem conta?</Text>
            <TouchableOpacity onPress={handleGoToCreateAccount}>
              <Text style={styles.footerLink}> Criar conta</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PURPLE,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
  },
  card: {
    width: '88%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  appTitle: {
    fontSize: 22,
    color: PURPLE,
    textAlign: 'center',
    marginBottom: 28,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#3B2A59',
    marginBottom: 4,
    textAlign: 'left', // “Entre na sua conta” alinhado ao formulário
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#7A7A7A',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#F2E9FF',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    color: '#3B2A59',
  },
  primaryButton: {
    backgroundColor: PURPLE,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
  },
  footerText: {
    fontSize: 13,
    color: '#7A7A7A',
  },
  footerLink: {
    fontSize: 13,
    color: PURPLE,
    fontWeight: '500',
  },
});

export default LoginScreen;
