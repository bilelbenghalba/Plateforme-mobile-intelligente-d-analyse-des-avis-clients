import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from '../styles/CustomButtonStyles'; // Assurez-vous que le chemin est correct

const CustomButton = ({ title, onPress, variant = 'primary' }) => {
    const buttonStyle = variant === 'primary' ? styles.primary : styles.secondary;
    const textStyle = variant === 'secondary' ? styles.secondaryText : styles.primaryText;

    return (
        <TouchableOpacity
            style={[styles.button, buttonStyle]} // Fusionner les styles ici
            onPress={onPress}
            activeOpacity={0.7}
        >
            {typeof title === 'string' ? (
                <Text style={[styles.text, textStyle]}>{title}</Text>
            ) : React.isValidElement(title) ? (
                title // Rendre l'élément React valide tel quel
            ) : (
                <Text style={[styles.text, textStyle]}>{String(title)}</Text>
            )}
        </TouchableOpacity>
    );
};

export default CustomButton;
