// Cartão de um post na lista (Dashboard e Favoritos)
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';

export default function PostCard({ title, body, authorName, favorite, onPress, onToggleFavorite }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        {onToggleFavorite ? (
          <Pressable onPress={onToggleFavorite} hitSlop={12} accessibilityLabel="Favoritar">
            <Ionicons
              name={favorite ? 'star' : 'star-outline'}
              size={22}
              color={favorite ? colors.star : colors.textMuted}
            />
          </Pressable>
        ) : null}
      </View>
      <Text style={styles.body} numberOfLines={2}>
        {body}
      </Text>
      {authorName ? (
        <View style={styles.footer}>
          <Ionicons name="person-circle-outline" size={16} color={colors.primary} />
          <Text style={styles.author}>{authorName}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: { opacity: 0.8 },
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    textTransform: 'capitalize',
  },
  body: { marginTop: 6, fontSize: 14, color: colors.textMuted, lineHeight: 20 },
  footer: { flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 4 },
  author: { fontSize: 13, color: colors.primary, fontWeight: '600' },
});
