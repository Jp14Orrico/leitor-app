// Tela Principal (Dashboard): lista de posts da API com busca, filtro por autor e favoritos
import { useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import Loading from '../components/Loading';
import MessageView from '../components/MessageView';
import PostCard from '../components/PostCard';
import FilterChips from '../components/FilterChips';
import TextField from '../components/TextField';
import usePosts from '../hooks/usePosts';
import useFavorites from '../hooks/useFavorites';
import useDebounce from '../hooks/useDebounce';
import { useAuth } from '../hooks/useAuth';
import { colors, spacing } from '../theme';

const ALL = 'all';
const FAVORITES = 'favorites';

export default function DashboardScreen({ navigation }) {
  const { user } = useAuth();
  const { posts, authors, loading, refreshing, error, refresh, retry } = usePosts();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState(ALL);
  const debouncedSearch = useDebounce(search);

  const filterOptions = useMemo(
    () => [
      { value: ALL, label: 'Todos' },
      { value: FAVORITES, label: '★ Favoritos' },
      ...authors.map((a) => ({ value: a.id, label: a.name.split(' ')[0] })),
    ],
    [authors]
  );

  // Aplica a busca por texto e o filtro selecionado
  const filteredPosts = useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();
    return posts.filter((p) => {
      if (filter === FAVORITES && !isFavorite(p.id)) return false;
      if (filter !== ALL && filter !== FAVORITES && p.userId !== filter) return false;
      if (!term) return true;
      return p.title.toLowerCase().includes(term) || p.body.toLowerCase().includes(term);
    });
  }, [posts, debouncedSearch, filter, isFavorite]);

  if (loading) return <Loading message="Buscando posts na API..." />;

  if (error) {
    return (
      <MessageView
        icon="cloud-offline-outline"
        title="Não foi possível carregar"
        message={error}
        actionLabel="Tentar novamente"
        onAction={retry}
      />
    );
  }

  const firstName = (user?.displayName || '').split(' ')[0];

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.greeting}>Olá{firstName ? `, ${firstName}` : ''}!</Text>
        <TextField
          icon="search-outline"
          placeholder="Buscar por título ou conteúdo"
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
          clearButtonMode="while-editing"
          style={styles.search}
        />
      </View>

      <View>
        <FilterChips options={filterOptions} selected={filter} onSelect={setFilter} />
      </View>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} colors={[colors.primary]} />
        }
        ListHeaderComponent={
          <Text style={styles.count}>
            {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}
          </Text>
        }
        ListEmptyComponent={
          <MessageView
            icon="search-outline"
            title="Nenhum post encontrado"
            message="Tente outra busca ou outro filtro."
          />
        }
        renderItem={({ item }) => (
          <PostCard
            title={item.title}
            body={item.body}
            authorName={item.author?.name}
            favorite={isFavorite(item.id)}
            onToggleFavorite={() => toggleFavorite(item)}
            onPress={() => navigation.navigate('Details', { postId: item.id })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  top: { paddingHorizontal: spacing.md, paddingTop: spacing.md },
  greeting: { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },
  search: { marginBottom: spacing.sm },
  list: { padding: spacing.md, paddingTop: spacing.sm, flexGrow: 1 },
  count: { fontSize: 13, color: colors.textMuted, marginBottom: spacing.sm },
});
