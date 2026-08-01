import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import PlaceCard from '../../components/PlaceCard';
import placesData from '../../data/places';
import colors from '../../theme/colors';
import normalizeText from '../../utils/normalizeText';


const HomeHeader = React.memo(function HomeHeader({
  resultCount,
  searchText,
  onChangeSearchText,
}) {
  return (
    <View>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>TURISMO • CULTURA • NATUREZA</Text>
        <Text style={styles.title}>Encantos de Garanhuns</Text>
        <Text style={styles.subtitle}>
          Descubra lugares marcantes da Cidade das Flores e encontre informações úteis para sua visita.
        </Text>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          accessibilityLabel="Pesquisar locais"
          autoCapitalize="none"
          autoCorrect={false}
          onChangeText={onChangeSearchText}
          placeholder="Pesquisar por nome, categoria ou bairro"
          placeholderTextColor="#7A8881"
          returnKeyType="search"
          style={styles.input}
          value={searchText}
        />
      </View>

      <View style={styles.resultsRow}>
        <Text style={styles.resultText}>
          {resultCount}{' '}
          {resultCount === 1 ? 'local encontrado' : 'locais encontrados'}
        </Text>
        {searchText ? <Text style={styles.filterText}>Pesquisa ativa</Text> : null}
      </View>
    </View>
  );
});

export default function Home({ navigation }) {
  const [places, setPlaces] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadingTimer = setTimeout(() => {
      setPlaces(placesData);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(loadingTimer);
  }, []);

  const filteredPlaces = useMemo(() => {
    const normalizedSearch = normalizeText(searchText);

    if (!normalizedSearch) {
      return places;
    }

    return places.filter((place) => {
      const searchableContent = normalizeText(
        `${place.name} ${place.category} ${place.neighborhood}`,
      );

      return searchableContent.includes(normalizedSearch);
    });
  }, [places, searchText]);

  function openDetails(place) {
    navigation.navigate('Details', { place });
  }

  function renderPlace({ item }) {
    return <PlaceCard place={item} onPress={() => openDetails(item)} />;
  }

  function renderEmptyList() {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🔎</Text>
        <Text style={styles.emptyTitle}>Nenhum local encontrado</Text>
        <Text style={styles.emptyMessage}>
          Verifique o texto pesquisado ou tente buscar por outra categoria ou bairro.
        </Text>
      </View>
    );
  }

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.loadingCard}>
          <ActivityIndicator color={colors.accent} size="large" />
          <Text style={styles.loadingTitle}>Carregando locais...</Text>
          <Text style={styles.loadingText}>Preparando seu passeio por Garanhuns.</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={[
          styles.list,
          filteredPlaces.length === 0 && styles.emptyList,
        ]}
        data={filteredPlaces}
        keyboardShouldPersistTaps="always"
        keyExtractor={(item) => item.id}
        ListEmptyComponent={renderEmptyList}
        ListHeaderComponent={
          <HomeHeader
            onChangeSearchText={setSearchText}
            resultCount={filteredPlaces.length}
            searchText={searchText}
          />
        }
        renderItem={renderPlace}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
  list: {
    paddingBottom: 28,
    paddingHorizontal: 16,
  },
  emptyList: {
    flexGrow: 1,
  },
  hero: {
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginHorizontal: -16,
    marginBottom: 18,
    paddingBottom: 28,
    paddingHorizontal: 22,
    paddingTop: 24,
  },
  eyebrow: {
    color: '#F0C876',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.4,
    marginBottom: 10,
  },
  title: {
    color: colors.white,
    fontSize: 31,
    fontWeight: '900',
    letterSpacing: -0.7,
    marginBottom: 8,
  },
  subtitle: {
    color: '#E5EFEA',
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 560,
  },
  searchContainer: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    paddingHorizontal: 14,
  },
  searchIcon: {
    color: colors.primary,
    fontSize: 27,
    fontWeight: '500',
    marginRight: 7,
    marginTop: -4,
  },
  input: {
    color: colors.text,
    flex: 1,
    fontSize: 15,
    paddingVertical: 14,
  },
  resultsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    marginTop: 13,
  },
  resultText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '700',
  },
  filterText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '800',
  },
  loadingContainer: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  loadingCard: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 22,
    borderWidth: 1,
    paddingHorizontal: 32,
    paddingVertical: 28,
    width: '100%',
  },
  loadingTitle: {
    color: colors.primary,
    fontSize: 19,
    fontWeight: '800',
    marginTop: 14,
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: 14,
    marginTop: 5,
    textAlign: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 50,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyMessage: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
});
