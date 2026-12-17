import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ACTIVITES } from '../../data/activites';
export default function Accueil() {
  const router = useRouter();
  const total = ACTIVITES.length;
  const completes = ACTIVITES.filter((a) => a.placesRestantes === 0).length;
  const avecPlaces = ACTIVITES.filter((a) => a.placesRestantes > 0).length;
  const placesTotales = ACTIVITES.reduce((s, a) => s + a.placesRestantes,0);
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.stats}>{total} activités</Text>
      <Text style={styles.stats}>{completes} activités complètes</Text>
      <Text style={styles.stats}>{avecPlaces} activités disponibles</Text>
      <Text style={styles.stats}>{placesTotales} places restantes</Text>
      <Pressable style={styles.bouton}onPress={() => router.push('/activites' as any)}>
        <Text style={styles.texteBouton}>Toutes les activités</Text>
      </Pressable>
      <Pressable style={styles.bouton}onPress={() =>router.push('/activites?categorie=atelier&disponibles=1' as any)}>
        <Text style={styles.texteBouton}>Ateliers disponibles</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {flex: 1,padding: 20,backgroundColor: '#FFFFFF',justifyContent: 'center',},
  titre: {fontSize: 26,fontWeight: 'bold',color: '#1E3A8A',marginBottom: 20,},
  stats: {fontSize: 16,color: '#374151',marginBottom: 12,},
  bouton: {backgroundColor: '#1E3A8A',borderRadius: 10,padding: 14,marginTop: 12,alignItems: 'center',},
  texteBouton: {color: '#FFFFFF',fontSize: 16,fontWeight: '600',},
});
