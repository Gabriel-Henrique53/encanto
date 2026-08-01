import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import colors from '../../theme/colors';

export default function PlaceCard({ place, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Abrir detalhes de ${place.name}`}
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Image source={place.image} style={styles.image} resizeMode="cover" />

      <View style={styles.content}>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{place.category}</Text>
        </View>

        <Text style={styles.name}>{place.name}</Text>
        <Text style={styles.neighborhood}>📍 {place.neighborhood}</Text>
        <Text style={styles.summary} numberOfLines={3}>
          {place.summary}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.detailsText}>Ver detalhes</Text>
          <Text style={styles.arrow}>›</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 22,
    borderWidth: 1,
    marginBottom: 18,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  cardPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  image: {
    width: '100%',
    height: 190,
    backgroundColor: colors.primarySoft,
  },
  content: {
    padding: 17,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primarySoft,
    borderRadius: 999,
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  categoryText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  name: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '800',
    lineHeight: 27,
    marginBottom: 5,
  },
  neighborhood: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 11,
  },
  summary: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  footer: {
    alignItems: 'center',
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingTop: 13,
  },
  detailsText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  arrow: {
    color: colors.accent,
    fontSize: 28,
    fontWeight: '700',
    lineHeight: 28,
  },
});
