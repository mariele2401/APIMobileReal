import { View, Text, Button, TextInput, FlatList } from "react-native";
import { useState, useEffect } from "react";

export default function APP() {
  const API = "http://10.0.2.2:3002/filmes"

  const [filmes, setFilmes] = useState([]);
  const [nome, setNome] = useState("");
  const [ano, setAno] = useState("");
  const [genero, setGenero] = useState("");
  const [capa, setCapa] = useState("");

  //Get- buscar filmes
  async function carregarFilmes() {
    const resposta = await fetch(API);
    const dados = await resposta.json();
    setFilmes(dados);
  }

  //post criar um filme
  async function adicionarFilme() {
    const novoFilme = {
      id: Date.now(),
      nome,
      ano: Number(ano),
      genero,
      capa
    };
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"

      },
      body: JSON.stringify(novoFilme)
    });
    setNome("");
    setAno("");
    setGenero("");
    setCapa("");
  }

  // DELETE filmes
  async function deletarFilme(id) {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });
    carregarFilmes()
  }



  //executar ao abrir
  useEffect(() => {
    carregarFilmes();
  }, []);
  return (
    <View style={{ marginTop: 50, padding: 20 }}>
      <Text>Lista de Filmes </Text>
      {/*Formulario de cadastro */}
      <TextInput
        placeholder="Digite o nome do filme"
        value={nome}
        onChange={setNome}
        style={{ borderWidth: 1, marginTop: 10 }}
      />
      <TextInput
        placeholder="Digite o ano do filme"
        value={ano}
        onChange={setAno}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginTop: 10 }}
      />
      <TextInput
        placeholder="Digite o genero do filme"
        value={genero}
        onChange={setGenero}
        style={{ borderWidth: 1, marginTop: 10 }}
      />
      <TextInput
        placeholder="Digite a url da capa do filme"
        value={capa}
        onChange={setCapa}
        style={{ borderWidth: 1, marginTop: 10 }}
      />
      <Button
      title="Adicionar"
      onPress={adicionarFilme}
      />
      {/* Lista */}
      <FlatList
        data={filmes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginTop: 10 }}>
            <Text> {item.nome} - {item.ano}</Text>
            <Button
              title="Excluir"
              onPress={() => carregarFilmes()}
            />

          </View>
        )}
      />

    </View>
  )
}