import React, { useState } from "react";
import { View, Text, TextInput, Alert } from "react-native";
import CustomButton from "../components/CustomButton";
import { verifyOtp } from "../api/auth.js"; // 👈 import ici
import styles from "../styles/verifyOtpStyles"; // si tu as fait le fichier de styles

const VerifyOtpScreen = ({ route, navigation }) => {
    const { email } = route.params;
    const [otp, setOtp] = useState("");

    const handleVerifyOtp = async () => {
        try {
            const res = await verifyOtp(email, otp); // 👈 appel API depuis api.js
            Alert.alert("✅ Succès", res.data.message || "OTP vérifié !");

            // Naviguer vers l'autre page (par exemple DomainesPage)
            navigation.navigate("DomainesPage");  // Remplace "DomainesPage" par le nom réel de ta page cible
        } catch (err) {
            console.error(err);
            Alert.alert("❌ Erreur", err.response?.data?.message || "Erreur de vérification OTP");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Vérification OTP</Text>
            <Text style={styles.label}>Entrez le code envoyé à votre adresse email</Text>
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="Entrer le code OTP"
                value={otp}
                onChangeText={setOtp}
            />
            <CustomButton title="Vérifier le code" onPress={handleVerifyOtp} />
        </View>
    );
};

export default VerifyOtpScreen;
