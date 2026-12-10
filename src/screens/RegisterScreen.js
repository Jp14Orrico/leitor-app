// Tela de Registro: cria o usuário no Firebase Auth e o perfil no Firestore
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import { getAuthErrorMessage, register } from '../services/authService';
import { colors, spacing } from '../theme';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function validate() {
    if (!name.trim() || !email.trim() || !password) return 'Preencha todos os campos.';
    if (password.length < 6) return 'A senha deve ter pelo menos 6 caracteres.';
    if (password !== confirm) return 'As senhas não coincidem.';
    return '';
  }

  async function handleRegister() {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      // Após o cadastro o usuário já fica logado e o app abre a Dashboard
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Criar conta</Text>
        <Text style={styles.subtitle}>Leva menos de um minuto</Text>

        <TextField label="Nome" icon="person-outline" placeholder="Seu nome" value={name} onChangeText={setName} />
        <TextField
          label="E-mail"
          icon="mail-outline"
          placeholder="voce@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextField
          label="Senha"
          icon="lock-closed-outline"
          placeholder="Mínimo de 6 caracteres"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TextField
          label="Confirmar senha"
          icon="lock-closed-outline"
          placeholder="Repita a senha"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          onSubmitEditing={handleRegister}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <PrimaryButton title="Cadastrar" onPress={handleRegister} loading={loading} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Já tem conta?</Text>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.link}> Entrar</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  container: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  title: { fontSize: 26, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 15, color: colors.textMuted, marginTop: 6, marginBottom: spacing.lg },
  link: { color: colors.primary, fontWeight: '600', fontSize: 15 },
  error: {
    color: colors.danger,
    backgroundColor: colors.dangerLight,
    padding: 12,
    borderRadius: 8,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.lg },
  footerText: { color: colors.textMuted, fontSize: 15 },
});
