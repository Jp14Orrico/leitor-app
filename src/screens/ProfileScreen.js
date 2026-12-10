// Tela de Perfil: dados do usuário (Firestore), estatísticas, histórico e logout
import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Loading from '../components/Loading';
import Avatar from '../components/Avatar';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import { confirmLogout } from '../components/CustomDrawerContent';
import useUserProfile from '../hooks/useUserProfile';
import useFavorites from '../hooks/useFavorites';
import notify from '../services/notify';
import { colors, radius, spacing } from '../theme';

function formatDate(timestamp) {
  if (!timestamp?.toDate) return '';
  return timestamp.toDate().toLocaleDateString('pt-BR');
}

export default function ProfileScreen({ navigation }) {
  const { profile, history, loading, saving, saveProfile } = useUserProfile();
  const { favorites } = useFavorites();

  const [name, setName] = useState('');
  const [bio, setBio] = useState('');

  // Preenche o formulário quando o perfil chega do Firestore
  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setBio(profile.bio || '');
    }
  }, [profile]);

  async function handleSave() {
    if (!name.trim()) {
      notify('Atenção', 'O nome não pode ficar vazio.');
      return;
    }
    try {
      await saveProfile({ name: name.trim(), bio: bio.trim() });
      notify('Perfil atualizado', 'Seus dados foram salvos no Firebase.');
    } catch (err) {
      notify('Erro', err.message);
    }
  }

  if (loading) return <Loading message="Carregando perfil..." />;

  const changed = name !== (profile?.name || '') || bio !== (profile?.bio || '');

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Avatar name={name || profile?.email} size={80} />
          <Text style={styles.name}>{profile?.name || 'Sem nome'}</Text>
          <Text style={styles.email}>{profile?.email}</Text>
          {profile?.createdAt ? (
            <Text style={styles.since}>Membro desde {formatDate(profile.createdAt)}</Text>
          ) : null}
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{favorites.length}</Text>
            <Text style={styles.statLabel}>Favoritos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{history.length}</Text>
            <Text style={styles.statLabel}>Vistos recentemente</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Editar perfil</Text>
        <TextField label="Nome" icon="person-outline" value={name} onChangeText={setName} />
        <TextField
          label="Bio"
          placeholder="Conte um pouco sobre você"
          value={bio}
          onChangeText={setBio}
          multiline
        />
        <PrimaryButton title="Salvar alterações" onPress={handleSave} loading={saving} disabled={!changed} />

        <Text style={styles.sectionTitle}>Histórico</Text>
        {history.length === 0 ? (
          <Text style={styles.empty}>Os posts que você abrir aparecerão aqui.</Text>
        ) : (
          history.map((item) => (
            <Pressable
              key={item.id}
              style={styles.historyItem}
              onPress={() => navigation.navigate('Details', { postId: item.postId })}
            >
              <Ionicons name="time-outline" size={18} color={colors.textMuted} />
              <Text style={styles.historyText} numberOfLines={1}>
                {item.title}
              </Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </Pressable>
          ))
        )}

        <PrimaryButton title="Sair da conta" variant="danger" onPress={confirmLogout} style={styles.logout} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  header: { alignItems: 'center', paddingVertical: spacing.md },
  name: { fontSize: 22, fontWeight: '800', color: colors.text, marginTop: spacing.md },
  email: { fontSize: 15, color: colors.textMuted, marginTop: 2 },
  since: { fontSize: 13, color: colors.textMuted, marginTop: 6 },
  stats: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.md,
    marginVertical: spacing.md,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '800', color: colors.primary },
  statLabel: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: colors.border },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.md },
  empty: { color: colors.textMuted, fontSize: 14 },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: radius.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  historyText: { flex: 1, fontSize: 14, color: colors.text, textTransform: 'capitalize' },
  logout: { marginTop: spacing.xl },
});
