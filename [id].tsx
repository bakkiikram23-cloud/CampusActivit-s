import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ACTIVITES } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const activite = ACTIVITES.find((a) => a.id === id);
  if (!activite) {
    return (
      <View style={styles.container}>
        <Text>Activité introuvable.</Text>
      </View>
    );}
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.texte}>Catégorie : {activite.categorie}</Text>
      <Text style={styles.texte}>Lieu : {activite.lieu}</Text>
      <Text style={styles.texte}>Description : {activite.description}</Text>
      <Text style={styles.texte}>Capacité : {activite.capacite}</Text>
      <Text style={styles.texte}>Inscrits : {activite.inscrits}</Text>
      <Text style={styles.texte}>Places restantes : {activite.placesRestantes}</Text>
      <Text style={activite.placesRestantes === 0 ? styles.complet : styles.disponible}>
        {activite.placesRestantes === 0 ? 'Complet' : 'Disponible'}
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {flex: 1,padding: 20,backgroundColor: '#F2F6FC',},
  titre: {fontSize: 26,fontWeight: 'bold',color: '#123B70',marginBottom: 20,},
  texte: {fontSize: 16,marginVertical: 10,},
  disponible: {color: 'green',fontWeight: 'bold',marginTop: 10,},
  complet: {color: 'red',fontWeight: 'bold',marginTop: 10,},
});
