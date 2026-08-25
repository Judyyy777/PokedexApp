import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';


export default function DetailsScreen({
  route,
  navigation,
}) {

  const {
    pokemonId,
    pokemonName,
  } = route.params;


  const [pokemon, setPokemon] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [favorite, setFavorite] =
    useState(false);


  // ==========================================
  // FETCH DETAILS
  // ==========================================

  useEffect(() => {

    fetchPokemonDetails();

  }, []);


  const fetchPokemonDetails =
    async () => {

      try {

        const response =
          await fetch(
            `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
          );


        if (!response.ok) {

          throw new Error(
            'Failed to load Pokemon'
          );

        }


        const data =
          await response.json();


        setPokemon(data);

      }


      catch (error) {

        console.log(error);

      }


      finally {

        setLoading(false);

      }

    };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {

    return (

      <View style={styles.center}>

        <ActivityIndicator
          size="large"
          color="#3478F6"
        />

        <Text style={styles.loadingText}>
          Loading details...
        </Text>

      </View>

    );

  }


  if (!pokemon) {

    return (

      <View style={styles.center}>

        <Text>
          Could not load Pokémon details.
        </Text>

      </View>

    );

  }


  // ==========================================
  // TYPE COLOURS
  // ==========================================

  const typeColors = {

    fire: '#F5A15D',

    water: '#6FA8E8',

    grass: '#79C267',

    electric: '#F4D35E',

    psychic: '#E58AB5',

    ice: '#8ED1D1',

    dragon: '#8A70C9',

    dark: '#6B6670',

    fairy: '#E9A6C8',

    normal: '#B8B8A8',

    fighting: '#D66B5D',

    poison: '#A76BB5',

    ground: '#D8B36A',

    flying: '#9A9FE0',

    bug: '#9DBF55',

    rock: '#B7A26A',

    ghost: '#8171A5',

    steel: '#8EA0A8',

  };


  const mainType =
    pokemon.types[0].type.name;


  return (

    <View style={styles.container}>

      {/* HERO */}

      <View
        style={[
          styles.hero,
          {
            backgroundColor:
              typeColors[mainType] ||
              '#9BC7F5',
          },
        ]}
      >

        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            navigation.goBack()
          }
        >

          <Ionicons
            name="arrow-back"
            size={27}
            color="#FFFFFF"
          />

        </TouchableOpacity>


        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() =>
            setFavorite(!favorite)
          }
        >

          <Ionicons
            name={
              favorite
                ? 'heart'
                : 'heart-outline'
            }
            size={28}
            color={
              favorite
                ? '#FF4D67'
                : '#FFFFFF'
            }
          />

        </TouchableOpacity>


        <Image
          source={{
            uri:
              pokemon
                .sprites
                .other[
                  'official-artwork'
                ]
                .front_default,
          }}

          style={styles.pokemonImage}

          resizeMode="contain"
        />

      </View>


      {/* INFORMATION */}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          styles.detailsContainer
        }
      >

        <Text style={styles.name}>

          {pokemon.name
            .charAt(0)
            .toUpperCase() +
            pokemon.name.slice(1)}

        </Text>


        <Text style={styles.number}>

          N°
          {String(pokemon.id).padStart(
            3,
            '0'
          )}

        </Text>


        {/* TYPES */}

        <View
          style={styles.typesContainer}
        >

          {pokemon.types.map(
            (typeItem) => {

              const typeName =
                typeItem.type.name;


              return (

                <View
                  key={typeName}

                  style={[
                    styles.typeBadge,
                    {
                      backgroundColor:
                        typeColors[
                          typeName
                        ] || '#999',
                    },
                  ]}
                >

                  <Text
                    style={styles.typeText}
                  >

                    {typeName
                      .charAt(0)
                      .toUpperCase() +
                      typeName.slice(1)}

                  </Text>

                </View>

              );

            }
          )}

        </View>


        {/* HEIGHT + WEIGHT */}

        <View
          style={styles.statsRow}
        >

          <View
            style={styles.statBox}
          >

            <Ionicons
              name="resize-outline"
              size={22}
              color="#3478F6"
            />

            <Text
              style={styles.statLabel}
            >
              Height
            </Text>

            <Text
              style={styles.statValue}
            >
              {pokemon.height / 10} m
            </Text>

          </View>


          <View
            style={styles.statBox}
          >

            <Ionicons
              name="barbell-outline"
              size={22}
              color="#3478F6"
            />

            <Text
              style={styles.statLabel}
            >
              Weight
            </Text>

            <Text
              style={styles.statValue}
            >
              {pokemon.weight / 10} kg
            </Text>

          </View>

        </View>


        {/* ABILITY */}

        <View
          style={styles.abilityBox}
        >

          <Text
            style={styles.statLabel}
          >
            Ability
          </Text>

          <Text
            style={styles.statValue}
          >

            {pokemon.abilities[0]
              ?.ability.name}

          </Text>

        </View>

      </ScrollView>

    </View>

  );

}


const styles = StyleSheet.create({

  container: {
    flex: 1,

    backgroundColor: '#FFFFFF',
  },


  hero: {
    height: 350,

    borderBottomLeftRadius: 35,

    borderBottomRightRadius: 35,

    justifyContent: 'center',

    alignItems: 'center',

    position: 'relative',
  },


  backButton: {
    position: 'absolute',

    top: 55,

    left: 20,

    zIndex: 2,
  },


  favoriteButton: {
    position: 'absolute',

    top: 55,

    right: 20,

    zIndex: 2,
  },


  pokemonImage: {
    width: 290,

    height: 290,

    marginTop: 30,
  },


  detailsContainer: {
    padding: 25,

    paddingBottom: 40,
  },


  name: {
    fontSize: 32,

    fontWeight: '800',

    color: '#222',
  },


  number: {
    fontSize: 15,

    color: '#777',

    marginTop: 2,
  },


  typesContainer: {
    flexDirection: 'row',

    marginTop: 15,
  },


  typeBadge: {
    paddingHorizontal: 17,

    paddingVertical: 8,

    borderRadius: 20,

    marginRight: 8,
  },


  typeText: {
    color: '#FFFFFF',

    fontWeight: '700',

    fontSize: 13,
  },


  statsRow: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    marginTop: 20,
  },


  statBox: {
    width: '48%',

    backgroundColor: '#FFFFFF',

    borderRadius: 14,

    padding: 15,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,

    shadowRadius: 5,

    elevation: 2,
  },


  abilityBox: {
    backgroundColor: '#FFFFFF',

    borderRadius: 14,

    padding: 15,

    marginTop: 14,

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,

    shadowRadius: 5,

    elevation: 2,
  },


  statLabel: {
    fontSize: 12,

    color: '#777',

    marginTop: 8,
  },


  statValue: {
    fontSize: 16,

    fontWeight: '700',

    color: '#222',

    marginTop: 4,
  },


  center: {
    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',

    backgroundColor: '#F7F9FC',
  },


  loadingText: {
    marginTop: 15,

    color: '#666',
  },

});