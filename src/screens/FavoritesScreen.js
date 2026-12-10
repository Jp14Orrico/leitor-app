// Tela de Favoritos: lista os posts salvos pelo usuário no Firestore
import { FlatList, StyleSheet } from 'react-native';
import Loading from '../components/Loading';
import MessageView from '../components/MessageView';
import PostCard from '../components/PostCard';
import useFavorites from '../hooks/useFavorites';
import { colors, spacing } from '../theme';

export default function FavoritesScreen({ navigation }) {
  const { favorites, loading, error, toggleFavorite } = useFavorites();

  if (loading) return <Loading message="Carregando favoritos do Firebase..." />;
  if (error) return <MessageView title="Erro ao carregar favoritos" message={error} />;

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.list}
      data={favorites}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={
        <MessageView
          icon="star-outline"
          title="Nenhum favorito ainda"
          message="Toque na estrela de um post para salvá-lo aqui."
          actionLabel="Ver posts"
          onAction={() => navigation.navigate('Inicio')}
        />
      }
      renderItem={({ item }) => (
        <PostCard
          title={item.title}
          body={item.body}
          favorite
          onToggleFavorite={() => toggleFavorite({ ...item, id: item.postId })}
          onPress={() => navigation.navigate('Details', { postId: item.postId })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: spacing.md, flexGrow: 1 },
});
