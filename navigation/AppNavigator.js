import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import DetailsScreen from '../screens/DetailsScreen';
import AboutScreen from '../screens/AboutScreen';


const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();


// ==========================================
// STACK NAVIGATOR
// Home → Details
// ==========================================

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="Details"
        component={DetailsScreen}
      />
    </Stack.Navigator>
  );
}


// ==========================================
// BOTTOM TAB NAVIGATOR
// Home | About
// ==========================================

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#3478F6',

        tabBarInactiveTintColor: '#888',

        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 5,
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home-outline';
          } else {
            iconName = 'information-circle-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >

      <Tab.Screen
        name="Home"
        component={HomeStack}
      />

      <Tab.Screen
        name="About"
        component={AboutScreen}
      />

    </Tab.Navigator>
  );
}


// ==========================================
// SETTINGS SCREEN
// ==========================================

function SettingsScreen() {
  return (
    <View style={styles.simpleScreen}>

      <Ionicons
        name="settings-outline"
        size={60}
        color="#3478F6"
      />

      <Text style={styles.simpleTitle}>
        Settings
      </Text>

      <Text style={styles.simpleText}>
        Manage your Pokedex application settings.
      </Text>

    </View>
  );
}


// ==========================================
// HELP SCREEN
// ==========================================

function HelpScreen() {
  return (
    <View style={styles.simpleScreen}>

      <Ionicons
        name="help-circle-outline"
        size={60}
        color="#3478F6"
      />

      <Text style={styles.simpleTitle}>
        Help & Support
      </Text>

      <Text style={styles.simpleText}>
        Need help? This section provides support
        for the Pokedex application.
      </Text>

    </View>
  );
}


// ==========================================
// LOGOUT SCREEN
// ==========================================

function LogoutScreen() {
  return (
    <View style={styles.simpleScreen}>

      <Ionicons
        name="log-out-outline"
        size={60}
        color="#3478F6"
      />

      <Text style={styles.simpleTitle}>
        Logout
      </Text>

      <Text style={styles.simpleText}>
        You have selected the logout option.
      </Text>

    </View>
  );
}


// ==========================================
// DRAWER NAVIGATOR
// Drawer → Bottom Tabs
// ==========================================

export default function AppNavigator() {

  return (
    <NavigationContainer>

      <Drawer.Navigator

        screenOptions={{
          headerShown: false,

          drawerActiveTintColor: '#3478F6',

          drawerLabelStyle: {
            fontSize: 15,
          },
        }}

      >

        {/* MAIN POKEDEX */}

        <Drawer.Screen
          name="Pokedex"
          component={MainTabs}

          options={{
            drawerIcon: ({ color, size }) => (

              <Ionicons
                name="home-outline"
                size={size}
                color={color}
              />

            ),
          }}
        />


        {/* SETTINGS */}

        <Drawer.Screen
          name="Settings"
          component={SettingsScreen}

          options={{
            drawerIcon: ({ color, size }) => (

              <Ionicons
                name="settings-outline"
                size={size}
                color={color}
              />

            ),
          }}
        />


        {/* HELP */}

        <Drawer.Screen
          name="Help & Support"
          component={HelpScreen}

          options={{
            drawerIcon: ({ color, size }) => (

              <Ionicons
                name="help-circle-outline"
                size={size}
                color={color}
              />

            ),
          }}
        />


        {/* LOGOUT */}

        <Drawer.Screen
          name="Logout"
          component={LogoutScreen}

          options={{
            drawerIcon: ({ color, size }) => (

              <Ionicons
                name="log-out-outline"
                size={size}
                color={color}
              />

            ),
          }}
        />

      </Drawer.Navigator>

    </NavigationContainer>
  );
}


// ==========================================
// STYLES
// ==========================================

const styles = StyleSheet.create({

  simpleScreen: {
    flex: 1,

    justifyContent: 'center',

    alignItems: 'center',

    padding: 30,

    backgroundColor: '#F7F9FC',
  },


  simpleTitle: {
    fontSize: 26,

    fontWeight: '700',

    marginTop: 20,

    color: '#222',
  },


  simpleText: {
    fontSize: 16,

    textAlign: 'center',

    color: '#666',

    marginTop: 10,

    lineHeight: 24,
  },

});