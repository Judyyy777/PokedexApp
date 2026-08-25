import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import PokemonCard from '../components/PokemonCard';


const CARD_COLORS = [
  '#9BC7F5',
  '#F7A96B',
  '#A9DB8B',
  '#C8A7E8',
  '#F4D35E',
  '#8ED1D1',
];


export default function HomeScreen({ navigation }) {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [favorites, setFavorites] = useState({});


  useEffect(() => {
    fetchPokemon();
  }, []);


  const fetchPokemon = async () => {
    try {
      setLoading(true);
      setError(false);

      const response = await fetch(
        'https://pokeapi.co/api/v2/pokemon?limit=20'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch Pokemon');
      }

      const data = await response.json();

      const pokemonList = data.results.map((item, index) => {
        const id = index + 1;

        return {
          id: id,
          name: item.name,
          image:
            `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
        };
      });

      setPokemon(pokemonList);
    } catch (error) {
      console.log(error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };


  const toggleFavorite = (id) => {
    setFavorites((previousFavorites) => ({
      ...previousFavorites,
      [id]: !previousFavorites[id],
    }));
  };


  const openDrawer = () => {
    navigation.getParent()?.getParent()?.openDrawer();
  };


  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3478F6" />

        <Text style={styles.loadingText}>
          Loading Pokémon...
        </Text>
      </View>
    );
  }


  if (error) {
    return (
      <View style={styles.center}>
        <Ionicons
          name="cloud-offline-outline"
          size={60}
          color="#3478F6"
        />

        <Text style={styles.errorTitle}>
          Something went wrong
        </Text>

        <Text style={styles.errorText}>
          We couldn't load the Pokémon.
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={fetchPokemon}
        >
          <Text style={styles.retryText}>
            Try Again
          </Text>
        </TouchableOpacity>
      </View>
    );
  }


  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity
          onPress={openDrawer}
          style={styles.menuButton}
        >
          <Ionicons
            name="menu"
            size={28}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Pokedex
        </Text>

        <View style={styles.headerSpacer} />

      </View>


      {/* TITLE */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>
          Pokémon
        </Text>

        <Text style={styles.subtitle}>
          Discover your favourite Pokémon
        </Text>
      </View>


      {/* POKEMON GRID */}
      <FlatList
        data={pokemon}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}

        renderItem={({ item, index }) => (
          <PokemonCard
            name={item.name}
            image={item.image}
            number={item.id}
            isFavorite={favorites[item.id] || false}

            backgroundColor={
              CARD_COLORS[index % CARD_COLORS.length]
            }

            onFavoritePress={() =>
              toggleFavorite(item.id)
            }

            onPress={() =>
              navigation.navigate('Details', {
                pokemonId: item.id,
                pokemonName: item.name,
              })
            }
          />
        )}
      />

    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },

  header: {
    height: 105,
    backgroundColor: '#3478F6',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 17,
  },

  menuButton: {
    width: 40,
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },

  headerSpacer: {
    width: 40,
  },

  titleContainer: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#222',
  },

  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },

  list: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },

  row: {
    justifyContent: 'space-between',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7F9FC',
    padding: 30,
  },

  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#666',
  },

  errorTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 15,
    color: '#222',
  },

  errorText: {
    fontSize: 15,
    color: '#777',
    marginTop: 8,
    textAlign: 'center',
  },

  retryButton: {
    backgroundColor: '#3478F6',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 20,
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});