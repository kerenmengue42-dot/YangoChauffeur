// src/types/ride.ts

// 1. Les différents états possibles d'une course Yango
export type RideStatus = 'en_attente' | 'acceptee' | 'en_route_client' | 'arrive_place' | 'course_en_cours' | 'termine' | 'annule';

// 2. Structure pour stocker les coordonnées GPS
export interface LocationData {
  latitude: number;
  longitude: number;
  heading?: number; // Permet de savoir dans quelle direction la voiture pointe
}

// 3. Spécificité : Structure de l'urgence "Ézéchiel"
export interface UrgenceEzechiel {
  typeMalaise: string;      // Ex: "Crise d'asthme", "Inconscience", "Douleur thoracique"
  description: string;      // Texte tapé par le client pour décrire la situation
  horodatage: number;       // Date et heure du déclenchement du signal (timestamp)
  mediaUrl?: string;        // Lien Firebase Storage si le client envoie une photo/vidéo
  mediaType?: 'image' | 'video';
  isVideoDirectActive: boolean; // True si le client lance l'appel vidéo présentiel (via Agora)
}

// 4. Structure complète d'un document de Course dans Firestore
export interface RideRequest {
  id: string;               // Identifiant unique de la course (ID du document Firestore)
  clientId: string;         // ID Firebase Auth du passager
  chauffeurId?: string;     // ID Firebase Auth de vous (le chauffeur), vide au départ
  
  depart: LocationData;     // Point de ramassage du client
  destination: LocationData;// Point d'arrivée
  adresseDepart: string;    // Version texte (Ex: "Poste Centrale, Yaoundé")
  adresseDestination: string;// Version texte (Ex: "Hôpital Général")
  
  statut: RideStatus;       // État actuel de la course
  prixEstime: number;       // Prix de la course calculé au départ
  
  // Le champ d'urgence Ézéchiel (Optionnel : existe uniquement si le bouton est cliqué)
  urgence?: UrgenceEzechiel; 
}

// 5. Structure du profil Chauffeur dans Firestore (Pour l'Étape 2 - Vérification du rôle)
export interface ChauffeurProfile {
  uid: string;
  nom: string;
  prenom: string;
  telephone: string;
  role: 'chauffeur';        // Rôle strict pour bloquer l'accès aux clients
  estEnLigne: boolean;      // Statut de connexion du chauffeur
  positionActuelle?: LocationData;
}
