import React from 'react';

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';


export default function PokemonCard({
  name,
  image,
  number,
  isFavorite,
  onFavoritePress,
  onPress,
  backgroundColor,
}) {

  return (

    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >

      {/* IMAGE */}

      <View
        style={[
          styles.imageSection,
          {
            backgroundColor:
              backgroundColor,
          },
        ]}
      >

        <TouchableOpacity
          style={styles.heartButton}
          onPress={onFavoritePress}
        >

          <Ionicons
            name={
              isFavorite
                ? 'heart'
                : 'heart-outline'
            }
            size={22}
            color={
              isFavorite
                ? '#FF4D67'
                : '#FFFFFF'
            }
          />

        </TouchableOpacity>


        <Image
          source={{
            uri: image,
          }}
          style={styles.pokemonImage}
          resizeMode="contain"
        />

      </View>


      {/* INFORMATION */}

      <View style={styles.infoSection}>

        <Text style={styles.name}>

          {name.charAt(0).toUpperCase() +
            name.slice(1)}

        </Text>


        <Text style={styles.number}>

          N°
          {String(number).padStart(3, '0')}

        </Text>

      </View>

    </TouchableOpacity>

  );

}


const styles = StyleSheet.create({

  card: {
    width: '48%',

    backgroundColor: '#FFFFFF',

    borderRadius: 16,

    marginBottom: 16,

    overflow: 'hidden',

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.08,

    shadowRadius: 5,

    elevation: 3,
  },


  imageSection: {
    height: 145,

    justifyContent: 'center',

    alignItems: 'center',

    position: 'relative',
  },


  pokemonImage: {
    width: 125,

    height: 125,
  },


  heartButton: {
    position: 'absolute',

    top: 10,

    right: 10,

    zIndex: 2,

    padding: 5,
  },


  infoSection: {
    paddingHorizontal: 12,

    paddingVertical: 12,
  },


  name: {
    fontSize: 17,

    fontWeight: '700',

    color: '#222',
  },


  number: {
    fontSize: 12,

    color: '#777',

    marginTop: 3,
  },

});