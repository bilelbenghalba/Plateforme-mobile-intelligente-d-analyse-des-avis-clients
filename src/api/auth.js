import axios from 'axios';

const API_BASE_URL = 'http://192.168.1.14:3003/api/auth'; // Assure-toi que l'URL est correcte


export const registerUser = async (userData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/register`, userData);

        // Retourner la réponse pour la gestion dans handleRegister
        return response.data;
    } catch (error) {
        console.error('Erreur lors de l\'enregistrement:', error);

        // Gérer les erreurs et renvoyer un message en cas d'échec
        throw {
            message: error.response?.data?.message || 'Erreur inconnue'
        };
    }
};




// 🔐 Connexion d’un utilisateur + génération OTP
// Fonction pour connecter un utilisateur et générer OTP
export const loginUser = async (email, password) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/login`, { email, password });
        console.log('Réponse de la connexion:', response.data); // Log de la réponse
        return response.data; // Retourne les données de la réponse
    } catch (error) {
        if (error.response) {
            console.error('Erreur lors de la connexion:', error.response.data);
            throw {
                message: error.response.data.message || 'Erreur inconnue lors de la connexion',
                status: error.response.status // ajout du status
            };
        } else if (error.request) {
            console.error('Erreur réseau, pas de réponse:', error.request);
            throw {
                message: 'Erreur réseau, pas de réponse',
                status: 503 // Service Unavailable
            };
        } else {
            console.error('Erreur de configuration:', error.message);
            throw {
                message: 'Erreur de configuration',
                status: 400 // Bad Request
            };
        }
    }
};

// 🔐 Vérification OTP
export const verifyOtp = async (email, otp) => {
    return axios.post(`${API_BASE_URL}/verify-otp`, { email, otp });
};
