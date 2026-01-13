import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    background: {
        flex: 1,
        justifyContent: 'center',
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        justifyContent: 'space-between',
    },
    header: {
        alignItems: 'center',
        marginTop: 40,
    },
    logo: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#7f8c8d',
        textAlign: 'center',
        marginBottom: 30,
        paddingHorizontal: 20,
    },
    charactersArea: {
        flex: 1,
        position: 'relative',
    },
    character: {
        position: 'absolute',
        alignItems: 'center',
    },
    characterImg: {
        width: 80,
        height: 80,
    },
    bubble: {
        backgroundColor: '#fff',  // Vous pouvez changer la couleur de fond ici si nécessaire
        borderRadius: 25,  // Des coins arrondis plus marqués
        padding: 12,  // Un peu plus de padding pour le texte
        marginBottom: 15, // Un peu plus de marge entre les bulles
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,  // Plus de rayon pour l'ombre
        elevation: 6,  // Effet d'élévation plus marqué
        width: 'auto',  // Adaptable à la taille du texte
        maxWidth: 250, // Limite de largeur pour éviter que la bulle soit trop large
        alignSelf: 'flex-start',  // Vous pouvez changer cette valeur pour aligner à droite si nécessaire
    },
    bubbleText: {
        fontSize: 14,
        color: '#2c3e50',  // Couleur du texte (sombre pour la lisibilité)
        textAlign: 'center', // Le texte est centré à l'intérieur de la bulle
    },
    actions: {
        marginBottom: 40,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
    },
    featuresContainer: {
        marginVertical: 30,
        paddingHorizontal: 20,
    },
    featureRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 20,
    },
    feature: {
        alignItems: 'center',
        width: '40%',
    },
    featureIcon: {
        width: 50,
        height: 50,
        marginBottom: 10,
    },
    featureText: {
        fontSize: 14,
        color: '#2c3e50',
        textAlign: 'center',
    },
});

export default styles;
