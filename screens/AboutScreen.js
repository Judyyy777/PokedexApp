import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';


export default function AboutScreen() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Pokedex
        </Text>
      </View>


      <View style={styles.content}>

        <View style={styles.iconCircle}>
          <Ionicons
            name="ellipse"
            size={80}
            color="#3478F6"
          />

          <View style={styles.innerCircle}>
            <View style={styles.centerCircle} />
          </View>
        </View>


        <Text style={styles.title}>
          About Pokedex
        </Text>


        <Text style={styles.description}>
          This is a simple Pokedex application
          built with React Native and Expo.
          {'\n\n'}
          It uses live data from the PokeAPI
          to display information about Pokémon.
        </Text>

      </View>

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
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 17,
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
  },

  iconCircle: {
    width: 145,
    height: 145,
    borderRadius: 73,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 7,

    elevation: 3,
  },

  innerCircle: {
    position: 'absolute',
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  centerCircle: {
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: '#3478F6',
    borderWidth: 5,
    borderColor: '#FFFFFF',
  },

  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#222',
    marginTop: 35,
  },

  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#666',
    textAlign: 'center',
    marginTop: 15,
  },
});