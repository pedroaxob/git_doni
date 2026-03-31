import { StyleSheet, Text, View, FlatList, InteractionManager } from 'react-native';

export default function App() {

  const tarefas =[

    {id:'1',titulo:"Aprender Git"},
    {id:'2',titulo:"Aprender a fazer commit"},
    {id:'3',titulo:"Aprender utilizar o GitHub"},
    {id:'4',titulo:"Fazer Git Clone"}

  ]


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Tarefas</Text>


    <FlatList 
    data={tarefas}
    keyExtractor={(item)=>item.id}
    renderItem={({item})=>(
      <text style={{color:'white'}}>{item.titulo}</text>
    )}
    
    
    />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  titulo:{
    fontSize:48,
    fontWeight:'bold',
    color:'white',
    marginBottom:20
  },
  item:{
    color: "white",
    fontSize: 30,
    borderRadius: 12,
    backgroundColor: 'white',
    margin: '20',
    padding: '10'
  }
});
