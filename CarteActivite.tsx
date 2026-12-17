import { Pressable, Text, StyleSheet } from 'react-native';
import type { Activite } from '../data/activites';

type Props = {
  activite: Activite;
  onPress: () => void;
};
export function CarteActivite({ activite, onPress }: Props) {
  const complet = activite.placesRestantes === 0;
  return (
    <Pressable style={styles.carte} onPress={onPress}>
      <Text style={styles.titre}>
        {activite.titre}
      </Text>
      <Text style={styles.categorie}>Catégorie : {activite.categorie}</Text>
      <Text style={styles.places}>
        Places restantes : {activite.placesRestantes}
      </Text>
      <Text style={complet ? styles.complet : styles.disponible}>{complet ? 'Complet' : 'Disponible'}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  carte: {backgroundColor: '#FFFFFF',borderRadius: 12,padding: 14,margin: 10,borderWidth: 1,borderColor: '#D0DCEB',},
  titre: {fontSize: 17,fontWeight: 'bold',color: '#123B70',},
  categorie: {fontSize: 14,color: '#444444',marginTop: 5,},
  places: {fontSize: 14,marginTop: 6,},
  disponible: {color: 'green',marginTop: 6,fontWeight: 'bold',},
  complet: {color: 'red',marginTop: 6,fontWeight: 'bold',},
});
