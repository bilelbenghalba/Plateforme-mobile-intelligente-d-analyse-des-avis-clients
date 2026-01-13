import React, { useEffect, useRef, useState } from "react";
import {
    ScrollView,
    View,
    Text,
    Image,
    TouchableOpacity,
    Animated,
    StatusBar,
} from "react-native";
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'; // Assurez-vous que c'est bien importé
import domains from "../data/domainsData";  // Importez vos données depuis le fichier
import styles from "../styles/domainesStyles";
import SearchBar from "../components/SearchBar";  // Importation de SearchBar

const DomainesPage = ({ navigation }) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleValue = useRef(new Animated.Value(0.95)).current;
    const [searchQuery, setSearchQuery] = useState('');
    const [filteredDomains, setFilteredDomains] = useState(domains);
    const scrollViewRef = useRef(null);  // Référence pour ScrollView
    const domainRefs = useRef([]); // Tableau de références pour chaque domaine

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.spring(scaleValue, {
                toValue: 1,
                friction: 7,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    useEffect(() => {
        setFilteredDomains(
            domains.filter(domain => {
                // Filtrer par nom de domaine
                const matchesDomainName = domain.name.toLowerCase().includes(searchQuery.toLowerCase());

                // Filtrer par titre des images ou autres éléments associés
                const matchesImageTitles = domain.images?.some(image =>
                    image.title.toLowerCase().includes(searchQuery.toLowerCase())
                );

                // Retourner vrai si l'une des conditions de recherche est vraie
                return matchesDomainName || matchesImageTitles;
            })
        );
    }, [searchQuery]);



    const handleImagePress = (title) => {
        Animated.sequence([
            Animated.timing(scaleValue, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.spring(scaleValue, {
                toValue: 1,
                friction: 5,
                useNativeDriver: true,
            }),
        ]).start(() => {
            navigation.navigate("DomainDetail", { title });
        });
    };

    const renderDomainCard = (domain, index) => {
        const iconName = domain.icon || 'question-circle'; // Valeur par défaut si l'icône est absente ou incorrecte

        return (
            <Animated.View
                key={`domain-${index}`}
                style={[styles.domainContainer, { opacity: fadeAnim }]}
                ref={el => domainRefs.current[index] = el}  // Attacher la référence pour le domaine
            >
                <View style={styles.domainHeader}>
                    <FontAwesome5
                        name={iconName} // Passez le nom de l'icône ici
                        size={28}
                        color="#4361ee"
                        style={styles.domainIcon}
                    />
                    <Text style={styles.domainName}>{domain.name}</Text>
                </View>

                {domain.images?.length > 0 ? (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.imageContainer}
                        contentContainerStyle={styles.imageScrollContent}
                    >
                        {domain.images.map((image, imgIndex) => (
                            <TouchableOpacity
                                key={`image-${imgIndex}`}
                                onPress={() => handleImagePress(image.title)}
                                activeOpacity={0.7}
                                ref={el => domainRefs.current[index] = el}  // Références pour chaque image
                            >
                                <View style={styles.imageWrapper}>
                                    <Image
                                        source={{ uri: image.uri }}
                                        style={styles.image}
                                        resizeMode="cover"
                                    />
                                    <LinearGradient
                                        colors={['transparent', 'rgba(0,0,0,0.8)']}
                                        style={styles.imageTitleContainer}
                                    >
                                        <Text style={styles.imageTitle} numberOfLines={2}>
                                            {image.title}
                                        </Text>
                                    </LinearGradient>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                ) : (
                    <View style={styles.emptyContainer}>
                        <FontAwesome5 name="exclamation-circle" size={40} color="#495057" />
                        <Text style={styles.noImagesText}>Aucune image disponible</Text>
                    </View>
                )}
            </Animated.View>
        );
    };

    return (
        <View style={styles.screenContainer}>
            <StatusBar barStyle="light-content" translucent={true} />

            {/* Nouveau dégradé clair et professionnel avec couleurs modernes */}
            <LinearGradient
                colors={["#f0f4f8", "#a0c4ff"]} // Dégradé plus subtil entre un gris clair et un bleu pastel
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.backgroundGradient}
            />

            {/* Barre de recherche */}
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

            <Animated.ScrollView
                ref={scrollViewRef}  // Attacher la référence à ScrollView
                style={{ opacity: fadeAnim }}
                contentContainerStyle={styles.scrollContainer}
            >
                {filteredDomains.map(renderDomainCard)}

                <TouchableOpacity
                    style={styles.homeButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.8}
                >
                    <FontAwesome5 name="arrow-left" size={24} color="white" />
                    <Text style={styles.homeButtonText}>Retour à l'accueil</Text>
                </TouchableOpacity>
            </Animated.ScrollView>
        </View>
    );
};

export default DomainesPage;
