import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

const domains = [
    {
        name: "Hôtel",
        icon: "hotel",
        images: [
            {
                uri: "https://cdn.pixabay.com/photo/2017/11/08/11/22/lounge-2930070_1280.jpg",
                title: "Lounge Hôtel"
            },
            {
                uri: "https://picsum.photos/id/1015/300/200",
                title: "Chambre Confort"
            },
            {
                uri: "https://picsum.photos/id/1019/300/200",
                title: "Vue sur la Mer"
            },
            {
                uri: "https://picsum.photos/id/1020/300/200",
                title: "Piscine"
            },
            {
                uri: "https://picsum.photos/id/1021/300/200",
                title: "Salle de Gym"
            },
        ],
    },
    {
        name: "Restaurant",
        icon: "utensils",
        images: [
            {
                uri: "https://picsum.photos/id/1022/300/200",
                title: "Plateau de Fruits de Mer"
            },
            {
                uri: "https://picsum.photos/id/1023/300/200",
                title: "Dîner Raffiné"
            },
            {
                uri: "https://picsum.photos/id/1024/300/200",
                title: "Ambiance Chic"
            },
            {
                uri: "https://picsum.photos/id/1025/300/200",
                title: "Bar à Vin"
            },
            {
                uri: "https://picsum.photos/id/1026/300/200",
                title: "Dessert Gourmand"
            },
        ],
    },
    {
        name: "Salle de Sport",
        icon: "dumbbell",
        images: [
            {
                uri: "https://picsum.photos/id/1031/300/200",
                title: "Entraînement en Cours"
            },
            {
                uri: "https://picsum.photos/id/1032/300/200",
                title: "Équipement de Musculation"
            },
            {
                uri: "https://picsum.photos/id/1033/300/200",
                title: "Salle de Cardio"
            },
            {
                uri: "https://picsum.photos/id/1034/300/200",
                title: "Cours de Yoga"
            },
            {
                uri: "https://picsum.photos/id/1035/300/200",
                title: "Vue Intérieure"
            },
        ],
    },
    {
        name: "Clinique",
        icon: "medkit",
        images: [
            {
                uri: "https://picsum.photos/id/1041/300/200",
                title: "Salle de Consultation"
            },
            {
                uri: "https://picsum.photos/id/1042/300/200",
                title: "Équipement Médical"
            },
            {
                uri: "https://picsum.photos/id/1043/300/200",
                title: "Chambre de Récupération"
            },
            {
                uri: "https://picsum.photos/id/1044/300/200",
                title: "Salle d'Attente"
            },
            {
                uri: "https://picsum.photos/id/1045/300/200",
                title: "Équipe Médicale"
            },
        ],
    },
    {
        name: "Salle de Cinéma",
        icon: "film",
        images: [
            {
                uri: "https://picsum.photos/id/1051/300/200",
                title: "Écran Géant"
            },
            {
                uri: "https://picsum.photos/id/1052/300/200",
                title: "Confort de Siège"
            },
            {
                uri: "https://picsum.photos/id/1053/300/200",
                title: "Popcorn Frais"
            },
            {
                uri: "https://picsum.photos/id/1054/300/200",
                title: "Ambiance de Film"
            },
            {
                uri: "https://picsum.photos/id/1055/300/200",
                title: "Projection de Blockbuster"
            },
        ],
    },
    {
        name: "Magasin",
        icon: "shopping-basket",
        images: [
            {
                uri: "https://picsum.photos/id/1061/300/200",
                title: "Produits en Vitrine"
            },
            {
                uri: "https://picsum.photos/id/1062/300/200",
                title: "Rayons Bien Approvisionnés"
            },
            {
                uri: "https://picsum.photos/id/1063/300/200",
                title: "Offres Spéciales"
            },
            {
                uri: "https://picsum.photos/id/1064/300/200",
                title: "Caisse Rapide"
            },
            {
                uri: "https://picsum.photos/id/1065/300/200",
                title: "Sourire du Personnel"
            },
        ],
    },
    {
        name: "Événement",
        icon: "calendar",
        images: [
            {
                uri: "https://picsum.photos/id/1071/300/200",
                title: "Célébration en Cours"
            },
            {
                uri: "https://picsum.photos/id/1072/300/200",
                title: "Décor Élégant"
            },
            {
                uri: "https://picsum.photos/id/1073/300/200",
                title: "Rencontre de Réseau"
            },
            {
                uri: "https://picsum.photos/id/1074/300/200",
                title: "Discours Inspirant"
            },
            {
                uri: "https://picsum.photos/id/1075/300/200",
                title: "Ambiance Festive"
            },
        ],
    },
    {
        name: "Spa",
        icon: "bath",
        images: [
            {
                uri: "https://picsum.photos/id/1081/300/200",
                title: "Chambre de Soin"
            },
            {
                uri: "https://picsum.photos/id/1082/300/200",
                title: "Produits de Spa"
            },
            {
                uri: "https://picsum.photos/id/1083/300/200",
                title: "Détente"
            },
            {
                uri: "https://picsum.photos/id/1084/300/200",
                title: "Massage Relaxant"
            },
            {
                uri: "https://picsum.photos/id/1085/300/200",
                title: "Ambiance Tranquille"
            },
        ],
    },
    {
        name: "Centre de Rééducation",
        icon: "wheelchair",
        images: [
            {
                uri: "https://picsum.photos/id/1091/300/200",
                title: "Thérapie Physique"
            },
            {
                uri: "https://picsum.photos/id/1092/300/200",
                title: "Équipe de Réhabilitation"
            },
            {
                uri: "https://picsum.photos/id/1093/300/200",
                title: "Salle d'Exercice"
            },
            {
                uri: "https://picsum.photos/id/1094/300/200",
                title: "Suivi Médical"
            },
            {
                uri: "https://picsum.photos/id/1095/300/200",
                title: "Réhabilitation En Plein Air"
            },
        ],
    },
    {
        name: "Bibliothèque",
        icon:"book",
        images: [
            {
                uri: "https://picsum.photos/id/1101/300/200",
                title: "Étagères Remplies"
            },
            {
                uri: "https://picsum.photos/id/1102/300/200",
                title: "Coin Lecture"
            },
            {
                uri: "https://picsum.photos/id/1103/300/200",
                title: "Salle d'Étude"
            },
            {
                uri: "https://picsum.photos/id/1104/300/200",
                title: "Livres Anciens"
            },
            {
                uri: "https://picsum.photos/id/1105/300/200",
                title: "Ambiance Calme"
            },
        ],
    },
];

export default domains;
