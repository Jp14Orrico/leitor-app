// Tela de Detalhes: post completo, autor e comentários (API) + favoritar (Firestore)
import { useEffect, useLayoutEffect } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Loading from '../components/Loading';
import MessageView from '../components/MessageView';
import PrimaryButton from '../components/PrimaryButton';
import Avatar from '../components/Avatar';
import usePostDetails from '../hooks/usePostDetails';
import useFavorites from '../hooks/useFavorites';
import { useAuth } from '../hooks/useAuth';
import { addToHistory } from '../services/firestoreService';
import { colors, radius, spacing } from '../theme';

export default function DetailsScreen({ route, navigation }) {
  const { postId } = route.params;
  const { user } = useAuth();
  const { post, author, comments, loading, error, retry } = usePostDetails(postId);
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(postId);

  // Salva o post no histórico do usuário (Firestore) assim que ele carrega
  useEffect(() => {
    if (post && user) {
      addToHistory(user.uid, post).catch(() => {});
    }
  }, [post, user]);

  // Botão de favoritar no cabeçalho da Stack
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () =>
        post ? (
          <Pressable onPress={() => toggleFavorite(post)} hitSlop={12} accessibilityLabel="Favoritar">
            <Ionicons
              name={favorite ? 'star' : 'star-outline'}
              size={24}
              color={favorite ? colors.star : colors.text}
            />
          </Pressable>
        ) : null,
    });
  }, [navigation, post, favorite, toggleFavorite]);

  if (loading) return <Loading message="Carregando detalhes..." />;
  if (error) {
    return <MessageView title="Erro ao carregar" message={error} actionLabel="Tentar novamente" onAction={retry} />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>

      <PrimaryButton
        title={favorite ? '★ Remover dos favoritos' : '☆ Adicionar aos favoritos'}
        variant={favorite ? 'outline' : 'solid'}
        onPress={() => toggleFavorite(post)}
        style={styles.favButton}
      />

      {author ? (
        <View style={styles.authorCard}>
          <Avatar name={author.name} size={48} />
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>{author.name}</Text>
            <Text style={styles.muted}>@{author.username} · {author.company?.name}</Text>
            <Pressable onPress={() => Linking.openURL(`mailto:${author.email}`)}>
              <Text style={styles.link}>{author.email}</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      <Text style={styles.sectionTitle}>Comentários ({comments.length})</Text>
      {comments.map((c) => (
        <View key={c.id} style={styles.comment}>
          <Text style={styles.commentName}>{c.name}</Text>
          <Text style={styles.commentEmail}>{c.email}</Text>
          <Text style={styles.commentBody}>{c.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, textTransform: 'capitalize' },
  body: { fontSize: 16, color: colors.text, lineHeight: 24, marginTop: spacing.md },
  favButton: { marginTop: spacing.lg },
  authorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  authorInfo: { marginLeft: spacing.md, flex: 1 },
  authorName: { fontSize: 16, fontWeight: '700', color: colors.text },
  muted: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  link: { fontSize: 13, color: colors.primary, marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: spacing.xl, marginBottom: spacing.sm },
  comment: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  commentName: { fontSize: 14, fontWeight: '700', color: colors.text, textTransform: 'capitalize' },
  commentEmail: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  commentBody: { fontSize: 14, color: colors.text, marginTop: 6, lineHeight: 20 },
});
