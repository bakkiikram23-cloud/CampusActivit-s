import { View, Text, StyleSheet } from 'react-native';

export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Informations</Text>
      <Text style={styles.texte}>Faculté des Sciences Appliquées</Text>
      <Text style={styles.texte}>Module : IAIL S5</Text>
      <Text style={styles.texte}>Application CampusActivités</Text>
      <Text style={styles.texte}>Les données utilisées dans cette application sont stockées localement.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: '#F2F6FC',justifyContent: 'center',alignItems: 'center',padding: 20,},
  titre: {fontSize: 26,fontWeight: 'bold',color: '#123B70',marginBottom: 25,},
  texte: {fontSize: 16,textAlign: 'center',marginVertical: 10,color: '#333333',},
});
