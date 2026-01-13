import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import Button from '../components/CustomButton';
import styles from '../styles/RegisterScreen.styles';
import { registerUser } from "../api/auth";

const RegisterScreen = ({ navigation }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        userName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phoneNumber: '',
        gender: '',
    });

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    const handleNext = () => {
        if (step === 1 && (!formData.firstName || !formData.lastName)) {
            alert('Veuillez remplir tous les champs');
            return;
        }
        if (step === 2 && (!formData.email || !formData.phoneNumber)) {
            alert('Veuillez remplir tous les champs');
            return;
        }
        setStep(step + 1);
    };

    const handlePrevious = () => {
        setStep(step - 1);
    };

    const handleRegister = async () => {
        try {
            // Vérifiez que les mots de passe correspondent avant d'envoyer les données
            if (formData.password !== formData.confirmPassword) {
                alert('Les mots de passe ne correspondent pas.');
                return; // Empêche l'enregistrement si les mots de passe ne correspondent pas
            }

            // Préparez les données à envoyer au backend
            const userData = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                userName: formData.userName,
                email: formData.email,
                password: formData.password, // Envoie uniquement le mot de passe
                phoneNumber: formData.phoneNumber,
                gender: formData.gender
            };

            console.log('Données envoyées pour l\'enregistrement:', userData);

            // Envoyer la requête d'enregistrement au backend
            const response = await registerUser(userData);
            alert(response.message);  // Afficher un message de succès
            navigation.navigate('Login');  // Naviguer vers la page de login
        } catch (error) {
            console.error('Erreur lors de l\'enregistrement:', error);
            alert('Erreur lors de l\'enregistrement: ' + error.message); // Afficher le message d'erreur
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <>
                        <Text style={styles.stepTitle}>Étape 1/3 - Informations personnelles</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Prénom"
                            placeholderTextColor="#888"
                            value={formData.firstName}
                            onChangeText={(text) => handleChange('firstName', text)}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Nom"
                            placeholderTextColor="#888"
                            value={formData.lastName}
                            onChangeText={(text) => handleChange('lastName', text)}
                        />
                        <View style={styles.buttonContainer}>
                            <Button title="Suivant" onPress={handleNext} />
                        </View>
                    </>
                );
            case 2:
                return (
                    <>
                        <Text style={styles.stepTitle}>Étape 2/3 - Coordonnées</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Email"
                            keyboardType="email-address"
                            placeholderTextColor="#888"
                            value={formData.email}
                            onChangeText={(text) => handleChange('email', text)}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Téléphone"
                            keyboardType="phone-pad"
                            placeholderTextColor="#888"
                            value={formData.phoneNumber}
                            onChangeText={(text) => handleChange('phoneNumber', text)}
                        />
                        <View style={styles.buttonContainer}>
                            {step > 1 ? (
                                <Button
                                    title="Précédent"
                                    onPress={handlePrevious}
                                    style={[styles.buttonHalf, styles.secondaryButton]}
                                    textStyle={{fontSize: 16}} // Style du texte
                                />
                            ) : (
                                <View style={styles.buttonHalf} /> // Espace vide quand pas de bouton Précédent
                            )}

                            <Button
                                title={step < 3 ? "Suivant" : "S'inscrire"}
                                onPress={step < 3 ? handleNext : handleRegister}
                                style={styles.buttonHalf}
                                textStyle={{fontSize: 16}} // Style du texte
                            />
                        </View>
                    </>
                );
            case 3:
                return (
                    <>
                        <Text style={styles.stepTitle}>Étape 3/3 - Sécurité</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Nom d'utilisateur"
                            placeholderTextColor="#888"
                            value={formData.userName}
                            onChangeText={(text) => handleChange('userName', text)}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Mot de passe"
                            placeholderTextColor="#888"
                            secureTextEntry={true}  // Ajoutez ceci pour afficher les points noirs
                            value={formData.password}
                            onChangeText={(text) => handleChange('password', text)}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Confirmer le mot de passe"
                            placeholderTextColor="#888"
                            secureTextEntry={true}  // Ajoutez ceci pour afficher les points noirs
                            value={formData.confirmPassword}
                            onChangeText={(text) => handleChange('confirmPassword', text)}
                        />

                        <Text style={styles.genderTitle}>Genre :</Text>
                        <View style={styles.genderContainer}>
                            <TouchableOpacity
                                style={[styles.genderButton, formData.gender === 'Homme' && styles.genderSelected]}
                                onPress={() => handleChange('gender', 'Homme')}
                            >
                                <Text style={styles.genderText}>Homme</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.genderButton, formData.gender === 'Femme' && styles.genderSelected]}
                                onPress={() => handleChange('gender', 'Femme')}
                            >
                                <Text style={styles.genderText}>Femme</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.buttonContainer}>
                            <Button
                                title="Précédent"
                                onPress={handlePrevious}
                                style={styles.secondaryButton}
                            />
                            <Button title="S'inscrire" onPress={handleRegister} />
                        </View>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Créer un compte</Text>
            {renderStep()}
        </ScrollView>
    );
};

export default RegisterScreen;
