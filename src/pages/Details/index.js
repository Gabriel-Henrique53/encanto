import React from 'react';
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import InfoCard from '../../components/InfoCard';
import colors from '../../theme/colors';

export default function Details({ navigation, route }) {
  const place = route.params?.place;

  async function openLocation() {
    const query = encodeURIComponent(`${place.name}, ${place.address}`);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

    try {
      await Linking.openURL(mapsUrl);
    } catch (error) {
      console.error('Não foi possível abrir a localização:', error);
    }
  }

  if (!place) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorTitle}>Local não encontrado</Text>
        <Text style={styles.errorText}>
          Não foi possível carregar as informações deste local.
        </Text>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>Voltar à tela inicial</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
      style={styles.container}
    >
      <Image source={place.image} style={styles.image} resizeMode="cover" />

      <Pressable
        accessibilityRole="link"
        onPress={() => place.imageSourceUrl && Linking.openURL(place.imageSourceUrl)}
        style={styles.imageCreditBox}
      >
        <Text style={styles.imageCreditText}>
          Foto real: {place.imageCredit} • {place.imageLicense}
        </Text>
        <Text style={styles.imageSourceText}>Ver fonte da imagem ↗</Text>
      </Pressable>

      <View style={styles.content}>
        <View style={styles.categoryBadge}>
          <Text style={styles.category}>{place.category}</Text>
        </View>

        <Text style={styles.name}>{place.name}</Text>
        <Text style={styles.neighborhood}>📍 Bairro: {place.neighborhood}</Text>

        <Text style={styles.sectionTitle}>Informações da visita</Text>

        <InfoCard icon="📍" title="Endereço">
          {place.address}
        </InfoCard>

        <Pressable
          accessibilityHint="Abre este local no Google Maps"
          accessibilityLabel={`Abrir localização de ${place.name}`}
          accessibilityRole="link"
          onPress={openLocation}
          style={({ pressed }) => [
            styles.locationButton,
            pressed && styles.locationButtonPressed,
          ]}
        >
          <Text style={styles.locationButtonIcon}>🗺️</Text>
          <View style={styles.locationButtonContent}>
            <Text style={styles.locationButtonTitle}>Abrir localização</Text>
            <Text style={styles.locationButtonText}>Ver rota no Google Maps</Text>
          </View>
          <Text style={styles.locationButtonArrow}>›</Text>
        </Pressable>

        <InfoCard icon="🕐" title="Horário de funcionamento">
          {place.openingHours}
        </InfoCard>

        <InfoCard icon="🎟️" title="Entrada">
          {place.admission}
        </InfoCard>

        <InfoCard icon="♿" title="Acessibilidade">
          {place.accessibility}
        </InfoCard>

        <Text style={styles.sectionTitle}>Sobre o local</Text>
        <Text style={styles.description}>{place.description}</Text>

        <View style={styles.tipBox}>
          <Text style={styles.tipLabel}>DICA DE VISITA</Text>
          <Text style={styles.tipText}>{place.visitTip}</Text>
        </View>

        <View style={styles.warningBox}>
          <Text style={styles.warningTitle}>Observação importante</Text>
          <Text style={styles.warningText}>
            As informações possuem finalidade educacional. Horários, valores, acessibilidade e condições de visitação devem ser confirmados antes do passeio.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 34,
  },
  image: {
    backgroundColor: colors.primarySoft,
    height: 255,
    width: '100%',
  },
  imageCreditBox: {
    backgroundColor: colors.surface,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  imageCreditText: {
    color: colors.textMuted,
    fontSize: 12,
    lineHeight: 17,
  },
  imageSourceText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 3,
  },
  content: {
    padding: 18,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primarySoft,
    borderRadius: 999,
    marginBottom: 12,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  category: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.4,
  },
  name: {
    color: colors.text,
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: -0.5,
    lineHeight: 35,
    marginBottom: 7,
  },
  neighborhood: {
    color: colors.textMuted,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 23,
  },
  locationButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 16,
    flexDirection: 'row',
    marginBottom: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  locationButtonPressed: {
    opacity: 0.8,
  },
  locationButtonIcon: {
    fontSize: 25,
    marginRight: 12,
  },
  locationButtonContent: {
    flex: 1,
  },
  locationButtonTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '900',
  },
  locationButtonText: {
    color: colors.white,
    fontSize: 12,
    marginTop: 2,
    opacity: 0.82,
  },
  locationButtonArrow: {
    color: colors.white,
    fontSize: 30,
    fontWeight: '300',
    marginLeft: 10,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '900',
    marginBottom: 12,
    marginTop: 8,
  },
  description: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 25,
    textAlign: 'left',
  },
  tipBox: {
    backgroundColor: colors.primary,
    borderRadius: 18,
    marginTop: 20,
    padding: 18,
  },
  tipLabel: {
    color: '#F0C876',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 7,
  },
  tipText: {
    color: colors.white,
    fontSize: 15,
    lineHeight: 22,
  },
  warningBox: {
    backgroundColor: colors.warningBackground,
    borderColor: '#EBD98A',
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 14,
    padding: 16,
  },
  warningTitle: {
    color: colors.warningText,
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 6,
  },
  warningText: {
    color: colors.warningText,
    fontSize: 14,
    lineHeight: 21,
  },
  errorContainer: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: 28,
  },
  errorIcon: {
    fontSize: 42,
    marginBottom: 10,
  },
  errorTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    marginBottom: 8,
  },
  errorText: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    marginTop: 20,
    paddingHorizontal: 20,
    paddingVertical: 13,
  },
  backButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
});
