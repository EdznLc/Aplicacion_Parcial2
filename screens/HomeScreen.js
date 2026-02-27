import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';

export default function HomeScreen({navigation}){
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Audio Shop</Text>
            <Text style={styles.text}>Tienda especializada en equipos de audio: auriculares, DACs, amplificadores y accesorios seleccionados cuidadosamente.</Text>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ExampleEvent', {nombre: 'Edson'})}>
                <Text style={styles.buttonText}>Ir a Eventos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Counter')}>
                <Text style={styles.buttonText}>Ir al Contador</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, styles.ghostButton]} onPress={() => navigation.navigate('AbouteMeScreen')}>
                <Text style={[styles.buttonText, styles.ghostText]}>Acerca de mí</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent:'center',
        padding: 24,
        backgroundColor:'#f8e7f3'
    },
    title:{
        fontSize:28,
        textAlign: 'center',
        fontWeight:'700',
        marginBottom:12,
        color: '#8B0075'
    },
    text: {
        fontSize:16,
        textAlign:'center',
        color:'#b366b3',
        marginBottom:20
    },
    button: {
        marginTop: 12,
        backgroundColor: '#bb00ff',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 10,
        alignItems: 'center'
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600'
    },
    ghostButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#d8a5d8'
    },
    ghostText: {
        color:'#7d3a7d'
    }
});