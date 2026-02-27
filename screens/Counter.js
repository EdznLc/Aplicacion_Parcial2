import React, {useState} from "react";
import { View, Text, StyleSheet, TouchableOpacity} from "react-native";

export default function  Counter({navigation}){
    const [count, setCount] = useState(0);
    
    const handleIncrement = () => setCount(c => c + 1);
    const handleDecrement = () => setCount(c => c - 1);
    const handleReset = () => setCount(0);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Contador</Text>
            <Text style={styles.value}>{count}</Text>

            <View style={styles.row}>
                <TouchableOpacity style={styles.buttonPrimary} onPress={handleDecrement}>
                    <Text style={styles.buttonText}>Restar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonSecondary} onPress={handleReset}>
                    <Text style={styles.buttonText}>Reiniciar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.buttonPrimary} onPress={handleIncrement}>
                    <Text style={styles.buttonText}>Sumar</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.hint}>Aquí vemos el estado del contador</Text>

            <TouchableOpacity style={styles.buttonPrimary} onPress={() => navigation.navigate('ExampleEvent', {total: count})}>
                <Text style={styles.buttonText}>Enviar contador a Eventos</Text>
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
        padding: 24,
        backgroundColor:'#f8e7f3',
    },
    title: {
        fontSize:26,
        textAlign:'center',
        color:'#8B0075',
        fontWeight:'700',
        marginBottom:8
    },
    value: {
        fontSize:48,
        textAlign:'center',
        color:'#8B0075',
        fontWeight:'800',
        marginBottom:16
    },
    hint: {
        fontSize:14,
        textAlign:'center',
        color:'#b366b3',
        fontWeight:'400',
        opacity:0.9,
        marginTop:16
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 8,
        marginTop: 12
    },
    buttonPrimary: {
        backgroundColor: '#bb00ff',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 8,
        minWidth: 100,
        alignItems: 'center'
    },
    buttonSecondary: {
        backgroundColor: '#d8a5d8',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 8,
        minWidth: 100,
        alignItems: 'center'
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600'
    }
});