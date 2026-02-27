import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";

export default function  EventsExample({navigation, route}){
    const { nombre } = route.params ?? {};
    const total = route.params?.total;
    const handleShowData = () => Alert.alert('Datos recibidos', `Contador: ${total ?? 0}`);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Hola{nombre ? `, ${nombre}` : ''}</Text>
            {total !== undefined && (
                <Text style={styles.subtitle}>El total del contador es: {total}</Text>
            )}
            <Text style={styles.subtitle}>Ejemplo de eventos</Text>

            <TouchableOpacity style={styles.buttonSecondary} onPress={handleShowData}>
                <Text style={styles.buttonText}>Mostrar datos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.buttonPrimary, {marginTop:12}]} onPress={() => navigation.navigate('Home')}>
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent:'center',
        padding: 20,
        backgroundColor:'#f8e7f3',
    },
    title: {
        fontSize:22,
        textAlign:'center',
        color:'#8B0075',
        fontWeight:'700',
        marginBottom:8
    },
    subtitle: {
        fontSize:16,
        textAlign:'center',
        color:'#b366b3',
        marginBottom:8
    },
    buttonPrimary: {
        backgroundColor:'#bb00ff',
        padding:10,
        borderRadius:12,
        width:200,
        alignSelf:'center',
        alignItems:'center'
    },
    buttonSecondary: {
        backgroundColor:'#f0d4f0',
        padding:10,
        borderRadius:12,
        width:200,
        alignSelf:'center',
        alignItems:'center'
    },
    buttonText: {
        color:'#fff',
        fontWeight:'600'
    }
});