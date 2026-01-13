import { StyleSheet, Platform } from "react-native";

export default StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: '#f7f9fc',  // Couleur de fond de l'écran
    },
    scrollContainer: {
        paddingBottom: 40,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
    },
    backgroundGradient: {
        ...StyleSheet.absoluteFillObject,
        zIndex: -1,
    },
    domainContainer: {
        marginBottom: 32,
        backgroundColor: "#ffffff",
        borderRadius: 20, // Bordure arrondie
        padding: 16,
        marginHorizontal: 16,
        overflow: "hidden",
        borderWidth: 0.5,
        borderColor: "rgba(0, 0, 0, 0.1)", // Bordure subtile
        shadowColor: "#2b2d42",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5, // Légère élévation
    },
    domainHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    domainIcon: {
        marginRight: 12,
        backgroundColor: 'rgba(67, 97, 238, 0.1)', // Fond léger pour l'icône
        padding: 10,
        borderRadius: 10, // Icône ronde
        borderWidth: 1, // Bordure autour de l'icône
        borderColor: "#4361ee", // Couleur d'icône coordonnée
    },
    domainName: {
        fontSize: 22,
        fontWeight: "600", // Poids de police plus léger
        color: "#212529", // Couleur de texte sombre
        flex: 1,
    },
    searchBar: {
        backgroundColor: "#fff",
        borderRadius: 25,
        marginHorizontal: 16,
        marginTop: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        shadowColor: "#aaa",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    imageContainer: {
        marginTop: 15,
    },
    imageScrollContent: {
        paddingHorizontal: 8,
    },
    imageWrapper: {
        width: 280,
        height: 200,
        marginRight: 16,
        borderRadius: 15, // Bordure légèrement arrondie
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 4,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    imageTitleContainer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        paddingVertical: 14,
        paddingHorizontal: 16,
        height: '40%',
        justifyContent: 'flex-end',
    },
    imageTitle: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
        textShadowColor: "rgba(0, 0, 0, 0.5)",
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    imageBadge: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: 'rgba(0,0,0,0.6)',
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
    homeButton: {
        backgroundColor: "#4361ee",
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 30,
        margin: 24,
        alignSelf: "center",
        shadowColor: "#4361ee",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
        flexDirection: "row",
        alignItems: "center",
        minWidth: 200,
    },
    homeButtonText: {
        color: "#ffffff",
        fontSize: 18,
        fontWeight: "600",
        marginLeft: 12,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
    },
    noImagesText: {
        color: "#495057",
        fontSize: 16,
        marginTop: 12,
        textAlign: "center",
    },
});
