import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ACTIVITES } from '../../data/activites';
import { CarteActivite } from '../../components/CarteActivite';
export default function Activites() {
  const router = useRouter();
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();
  const listeFiltree = ACTIVITES.filter((activite) => {
    const filtreCategorie =!categorie || categorie === activite.categorie;
    const filtreDisponibilite =disponibles !== '1' || activite.placesRestantes > 0;
    return filtreCategorie && filtreDisponibilite;});
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Liste des activités</Text>
      <FlatList
        data={listeFiltree}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CarteActivite
            activite={item}onPress={() =>router.push(`/activites/${item.id}` as any)}/>)}
        ListEmptyComponent={
          <Text style={styles.message}>Aucune activité trouvée.</Text>}/>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: '#F2F6FC',},
  titre: {fontSize: 24,fontWeight: 'bold',color: '#123B70',textAlign: 'center',marginVertical: 20,},
  message: {textAlign: 'center',marginTop: 30,fontSize: 16,},
});
