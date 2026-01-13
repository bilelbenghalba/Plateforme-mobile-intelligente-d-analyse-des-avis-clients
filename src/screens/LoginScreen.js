import React, { useState } from 'react';
import { View, Text, TextInput, Alert } from 'react-native';
import Button from '../components/CustomButton';
import { loginUser } from "../api/auth";

import styles from '../styles/LoginScreenStyles'; // Importation du fichier de styles

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async () => {
        try {
            console.log('Tentative de login avec:', email, password);
            const data = await loginUser(email, password);
            console.log('Données reçues après login:', data);
            if (data.status) {
                navigation.navigate('VerifyOtp', { email });
            } else {
                Alert.alert('Erreur de connexion', data.message || "Erreur inconnue");
            }
        } catch (error) {
            console.error('Erreur lors de la tentative de connexion:', error);
            Alert.alert('Erreur de connexion', error.message || 'Veuillez vérifier vos identifiants ou votre connexion réseau.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Se Connecter</Text>

            {/* Champ Email */}
            <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#888"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            {/* Champ Mot de passe */}
            <TextInput
                style={styles.input}
                placeholder="Mot de passe"
                placeholderTextColor="#888"
                secureTextEntry={true}
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
            />

            <Button title="Se Connecter" onPress={handleLogin} />
        </View>
    );
};

export default LoginScreen;
