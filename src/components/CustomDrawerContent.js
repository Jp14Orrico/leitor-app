// Conteúdo personalizado do Drawer: cabeçalho com o usuário, rotas e o item "Sair"
import { Alert, Platform, StyleSheet, Text, View } from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItem,
  DrawerItemList,
} from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import { useAuth } from '../hooks/useAuth';
import { logout } from '../services/authService';
import { colors, spacing } from '../theme';

export function confirmLogout() {
  // Alert com botões não funciona na web, então usamos window.confirm lá
  if (Platform.OS === 'web') {
    if (window.confirm('Deseja realmente sair da sua conta?')) logout();
    return;
  }
  Alert.alert('Sair', 'Deseja realmente sair da sua conta?', [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Sair', style: 'destructive', onPress: () => logout() },
  ]);
}

export default function CustomDrawerContent(props) {
  const { user } = useAuth();
  const name = user?.displayName || 'Usuário';

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Avatar name={name} size={56} />
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <View style={styles.footer}>
        <DrawerItem
          label="Sair"
          onPress={confirmLogout}
          labelStyle={styles.logoutLabel}
          icon={({ size }) => <Ionicons name="log-out-outline" size={size} color={colors.danger} />}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingTop: 0 },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.xl + spacing.lg,
    backgroundColor: colors.primaryLight,
    marginBottom: spacing.sm,
  },
  name: { marginTop: spacing.md, fontSize: 18, fontWeight: '700', color: colors.text },
  email: { marginTop: 2, fontSize: 14, color: colors.textMuted },
  footer: { borderTopWidth: 1, borderTopColor: colors.border, paddingVertical: spacing.sm },
  logoutLabel: { color: colors.danger, fontWeight: '600' },
});
