import React from "react";
import { View, Text, StyleSheet, TouchableOpacity} from "react-native";

export default function  AbouteMeScreen({navigation}){
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Acerca de mí</Text>
            <Text style={styles.value}>Soy desarrollador apasionado por la tecnología y el desarrollo de Software. Me gusta aprender nuevas herramientas y trabajar en proyectos que resuelvan problemas reales.</Text>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('FoodFavScreen')}>
                <Text style={styles.buttonText}>Comidas favoritas</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('MoviesFavScreen')}>
                <Text style={styles.buttonText}>Películas favoritas</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, styles.ghostButton]} onPress={() => navigation.navigate('Home')}>
                <Text style={[styles.buttonText, styles.ghostButtonText]}>Volver a Home</Text>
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
    title: {
        fontSize:26,
        textAlign:'center',
        color:'#8B0075',
        fontWeight:'700',
        marginBottom:12
    },
    value: {
        fontSize:16,
        textAlign:'center',
        color:'#b366b3',
        fontWeight:'400',
        marginBottom:20,
        lineHeight:22
    },
    button: {
        backgroundColor:'#bb00ff',
        paddingVertical:12,
        paddingHorizontal:16,
        borderRadius:10,
        marginTop:12,
        width: '100%'
    },
    buttonText: {
        color:'#fff',
        fontWeight:'600',
        textAlign:'center'
    },
    ghostButton: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor:'#d8a5d8'
    },
    ghostButtonText: {
        color: '#7d3a7d'
    }
});