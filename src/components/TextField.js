// Campo de texto com rótulo e ícone
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';

export default function TextField({ label, icon, style, multiline, ...inputProps }) {
  return (
    <View style={[styles.wrapper, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={[styles.inputRow, multiline && styles.multilineRow]}>
        {icon ? <Ionicons name={icon} size={20} color={colors.textMuted} style={styles.icon} /> : null}
        <TextInput
          style={[styles.input, multiline && styles.multiline]}
          placeholderTextColor={colors.textMuted}
          multiline={multiline}
          {...inputProps}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: spacing.md },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 6 },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 12,
  },
  multilineRow: { alignItems: 'flex-start', paddingTop: 10 },
  icon: { marginRight: spacing.sm },
  input: { flex: 1, fontSize: 16, color: colors.text, paddingVertical: 12 },
  multiline: { minHeight: 90, textAlignVertical: 'top', paddingTop: 2 },
});
