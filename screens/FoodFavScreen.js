import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";

const pizza = require('../assets/pizza.jpg');
const burguer = require('../assets/burguer.jpeg');
const tacos = require('../assets/tacos.jpeg');

export default function  FoodFavScreen({navigation}){
    return (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.container}>
            <Text style={styles.title}>Mis comidas favoritas</Text>
            <Image source={pizza} style={styles.image} />
            <Text style={styles.value}>Pizza</Text>
            <Image source={burguer} style={styles.image} />
            <Text style={styles.value}>Hamburguesa</Text>
            <Image source={tacos} style={styles.image} />
            <Text style={styles.value}>Tacos</Text>
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('AbouteMeScreen')}>
                <Text style={styles.backButtonText}>Volver</Text>
            </TouchableOpacity>
        </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        padding: 24,
        backgroundColor: '#f8e7f3',
        justifyContent: 'flex-start'
    },
    container: {
        justifyContent:'flex-start'
    },
    title: {
        fontSize:24,
        textAlign:'center',
        color:'#8B0075',
        fontWeight:'700',
        marginBottom:12
    },
    image: {
        width: '100%',
        height: 200,
        borderRadius: 8,
        marginBottom: 12,
        resizeMode: 'cover'
    },
    value: {
        fontSize:16,
        textAlign:'center',
        color:'#b366b3',
        fontWeight:'400',
        marginBottom:8
    },
    backButton: {
        backgroundColor: '#bb00ff',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        marginTop: 24,
        width: '100%',
        alignItems: 'center'
    },
    backButtonText: {
        color: '#fff',
        fontWeight: '700',
        textAlign: 'center'
    }
});