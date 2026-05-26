import { useState } from 'react'

import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet
} from 'react-native'

export default function App() {

  const [tarefa, setTarefa] = useState('')
  const [tarefas, setTarefas] = useState([])

  function adicionarTarefa() {

    if (tarefa === '') {
      alert('Por favor, digite uma tarefa!')
      return
    }

    const novaTarefa = {
      id: Date.now(),
      nome: tarefa,
      concluida: false
    }

    setTarefas([...tarefas, novaTarefa])

    setTarefa('')

  }

  function concluirTarefa(id) {

    const listaAtualizada = tarefas.map(item => {

      if (item.id === id) {
        return {
          ...item,
          concluida: !item.concluida
        }
      }

      return item

    })

    setTarefas(listaAtualizada)

  }

  function excluirTarefa(id) {

    const listaAtualizada = tarefas.filter(
      item => item.id !== id
    )

    setTarefas(listaAtualizada)

  }

  return (

    <View style={styles.container}>

      <TextInput
        style={styles.input}
        placeholder='Digite uma tarefa'
        value={tarefa}
        onChangeText={setTarefa}
      />

      <Pressable
        style={styles.botao}
        onPress={adicionarTarefa}
      >
        <Text style={styles.textoBotao}>
          Adicionar
        </Text>
      </Pressable>

      <Text>
        Total: {tarefas.length}
      </Text>

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (

          <View style={styles.item}>

            <Pressable
              onPress={() => concluirTarefa(item.id)}
            >
              <Text
                style={[
                  styles.nome,
                  item.concluida && styles.concluida
                ]}
              >
                {item.nome}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => excluirTarefa(item.id)}
            >
              <Text style={styles.excluir}>
                X
              </Text>
            </Pressable>

          </View>

        )}
      />

    </View>

  )

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    marginTop: 50
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },

  botao: {
    backgroundColor: '#f3218e',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold'
  },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 10
  },

  nome: {
    fontSize: 18
  },

  concluida: {
    textDecorationLine: 'line-through',
    color: '#999'
  },

  excluir: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 18
  }

})