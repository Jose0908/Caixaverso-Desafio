import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { cores } from '@/styles';

const BemVindo = () => {
    return (
        <View style={styles.container}>
            <View style={styles.fotoContainer}>
                <Image
                    source={require("../assets/images/placeholder_avatar.jpg")}
                    style={styles.foto}
                    testID="avatar"
                />
            </View>
            <View style={styles.textoContainer}>
                <Text style={styles.bemVindo}>Bem-vindo,</Text>
                <Text style={styles.nome}>Lucas</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    fotoContainer: {
        marginRight: 15,
    },
    foto: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    textoContainer: {
        flexDirection: 'column',
    },
    bemVindo: {
        fontSize: 18,
        color: cores.texto,
        fontFamily: 'CAIXAStd-Regular',
    },
    nome: {
        fontSize: 22,
        color: cores.azulTitulo,
        fontFamily: 'CAIXAStd-Bold',
        marginTop: 4,
    },
});

export default BemVindo;
