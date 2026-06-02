import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, TouchableOpacity, Alert, SafeAreaView, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { Recurso } from './src/types/recurso';
import { getRecursos, createRecurso } from './src/services/api';

export default function App() {
  const [recursos, setRecursos] = useState<Recurso[]>([]);
  const [nome, setNome] = useState('');
  const [tipo, setTipo] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [nivel, setNivel] = useState('');
  const [unidade, setUnidade] = useState('');

  useEffect(() => {
    carregarRecursos();
  }, []);

  const carregarRecursos = async () => {
    const dados = await getRecursos();
    setRecursos(dados);
    verificarAlertas(dados);
  };

  const verificarAlertas = (dados: Recurso[]) => {
    dados.forEach(recurso => {
      const porcentagem = (recurso.nivelAtual / recurso.capacidadeTotal) * 100;
      if (porcentagem < 20) {
        Alert.alert('⚠️ ALERTA CRÍTICO', `Recurso ${recurso.nome} operando abaixo de 20%!`);
      }
    });
  };

  const handleCadastrar = async () => {
    if (!nome || !tipo || !capacidade || !nivel || !unidade) {
      Alert.alert('Erro', 'Preencha todos os parâmetros do sistema.');
      return;
    }

    const novoRecurso: Recurso = {
      nome,
      tipo,
      capacidadeTotal: parseFloat(capacidade),
      nivelAtual: parseFloat(nivel),
      unidadeMedida: unidade,
    };

    const cadastrado = await createRecurso(novoRecurso);
    if (cadastrado) {
      setNome(''); setTipo(''); setCapacidade(''); setNivel(''); setUnidade('');
      carregarRecursos();
    }
  };

  // O Header encapsula o formulário, resolvendo quebras de tela e desalinhamentos do Flexbox
  const renderHeader = () => (
      <View style={styles.headerContainer}>
        <Text style={styles.header}>LUNAR_OS // MONITOR</Text>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>NOVO REGISTRO</Text>

          <View style={styles.inputGroup}>
            <TextInput style={styles.input} placeholder="Identificação (Ex: Tanque A)" placeholderTextColor="#666" value={nome} onChangeText={setNome} />
            <TextInput style={styles.input} placeholder="Categoria (Ex: Água, Energia)" placeholderTextColor="#666" value={tipo} onChangeText={setTipo} />

            <View style={styles.row}>
              <TextInput style={[styles.input, styles.halfInput]} placeholder="Capacidade" placeholderTextColor="#666" value={capacidade} onChangeText={setCapacidade} keyboardType="numeric" />
              <TextInput style={[styles.input, styles.halfInput]} placeholder="Nível Atual" placeholderTextColor="#666" value={nivel} onChangeText={setNivel} keyboardType="numeric" />
            </View>

            <TextInput style={styles.input} placeholder="Unidade (Ex: Litros, kW)" placeholderTextColor="#666" value={unidade} onChangeText={setUnidade} />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleCadastrar} activeOpacity={0.8}>
            <Text style={styles.buttonText}>INICIALIZAR RECURSO</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 30, marginBottom: 15 }]}>SISTEMAS ATIVOS</Text>
      </View>
  );

  const renderItem = ({ item }: { item: Recurso }) => {
    const porcentagem = Math.min((item.nivelAtual / item.capacidadeTotal) * 100, 100);
    const isCritico = porcentagem < 20;
    const corBarra = isCritico ? '#FF3B30' : '#00FFCC';

    return (
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.titulo}>{item.nome}</Text>
            <View style={styles.badgeContainer}>
              <Text style={styles.badge}>{item.tipo.toUpperCase()}</Text>
            </View>
          </View>

          <Text style={styles.infoText}>
            NÍVEL: {item.nivelAtual} / {item.capacidadeTotal} {item.unidadeMedida}
          </Text>

          <View style={styles.barraFundo}>
            <View style={[styles.barraPreenchimento, { width: `${porcentagem}%`, backgroundColor: corBarra }]} />
          </View>

          {isCritico && <Text style={styles.alertaText}>STATUS: CRÍTICO</Text>}
        </View>
    );
  };

  return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardContainer}
        >
          <FlatList
              ListHeaderComponent={renderHeader()}
              data={recursos}
              keyboardShouldPersistTaps="handled"
              keyExtractor={(item) => item.id ? item.id.toString() : Math.random().toString()}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D17',
  },
  keyboardContainer: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headerContainer: {
    paddingTop: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: '900',
    color: '#00FFCC',
    textAlign: 'center',
    marginVertical: 20,
    letterSpacing: 2
  },
  sectionTitle: {
    color: '#8892B0',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 15
  },
  form: {
    backgroundColor: '#15192B',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#232942'
  },
  inputGroup: {
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#0B0D17',
    color: '#E2E8F0',
    borderWidth: 1,
    borderColor: '#232942',
    padding: 14,
    marginBottom: 12,
    borderRadius: 8,
    fontSize: 15
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  halfInput: {
    width: '48%'
  },
  button: {
    backgroundColor: '#00FFCC',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5
  },
  buttonText: {
    color: '#0B0D17',
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 1
  },
  card: {
    backgroundColor: '#15192B',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#232942'
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  titulo: {
    color: '#E2E8F0',
    fontWeight: 'bold',
    fontSize: 18,
    flex: 1, // Impede que o título empurre a badge para fora
    marginRight: 10
  },
  badgeContainer: {
    backgroundColor: '#232942',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center'
  },
  badge: {
    color: '#00FFCC',
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 5,
    letterSpacing: 1
  },
  infoText: {
    color: '#A0AEC0',
    fontSize: 14,
    marginBottom: 15,
    fontWeight: '500'
  },
  barraFundo: {
    height: 8,
    backgroundColor: '#0B0D17',
    borderRadius: 4,
    overflow: 'hidden'
  },
  barraPreenchimento: {
    height: '100%',
    borderRadius: 4
  },
  alertaText: {
    color: '#FF3B30',
    fontWeight: 'bold',
    fontSize: 12,
    marginTop: 12,
    letterSpacing: 1
  }
});