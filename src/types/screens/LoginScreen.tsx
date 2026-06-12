// src/screens/LoginScreen.tsx
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';

export const LoginScreen = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async () => {
    // Validation de base des champs
    if (!email.trim() || !password.trim()) {
      Alert.alert('Champs vides', 'Veuillez remplir votre email et votre mot de passe.');
      return;
    }

    setLoading(true);

    try {
      // TODO: Insérer ici la vraie logique de connexion avec Firebase Auth et Firestore :
      // 1. const userCredential = await auth().signInWithEmailAndPassword(email, password);
      // 2. const doc = await firestore().collection('chauffeurs').doc(userCredential.user.uid).get();
      // 3. Vérifier le rôle chauffeur, sinon déconnecter.
      
      console.log('Tentative de connexion avec:', email);
      
      // Simulation d'une attente réseau de 2 secondes
      // Remplacez la ligne 39 par celle-ci :
await new Promise((resolve: (value: unknown) => void) => setTimeout(resolve, 2000));

      
      Alert.alert('Succès', 'Connexion réussie (Mode Simulation)');
    } catch (error: any) {
      Alert.alert('Erreur', error.message || 'Une erreur est survenue lors de la connexion.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.brandTitle}>YANGO</Text>
          <Text style={styles.brandSubtitle}>PRO · CHAUFFEUR</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Connexion</Text>

          <TextInput
            style={styles.input}
            placeholder="Adresse email"
            placeholderTextColor="#9ca3af"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
            editable={!loading}
          />

          <TextInput
            style={styles.input}
            placeholder="Mot de passe"
            placeholderTextColor="#9ca3af"
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            value={password}
            onChangeText={setPassword}
            editable={!loading}
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#000000" />
            ) : (
              <Text style={styles.buttonText}>Se connecter</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827', // Fond sombre moderne (charte Yango Pro)
  },
  keyboardView: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  brandTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: '#facc15', // Jaune vif emblématique de Yango
    letterSpacing: 2,
  },
  brandSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    letterSpacing: 4,
    marginTop: 4,
  },
  formContainer: {
    backgroundColor: '#1f2937',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#374151',
    color: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#facc15',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: '#856404',
    opacity: 0.6,
  },
  buttonText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '700',
  },
});
