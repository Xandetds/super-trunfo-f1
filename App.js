import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import { pilots } from './pilots';

const piloto = pilots[0];

function renderEstrelas(quantidade) {
  return '⭐'.repeat(quantidade);
}

export default function App() {
  return (
    <ScrollView
      contentContainerStyle={styles.tela}
      style={styles.fundoScroll}
    >
      <StatusBar style="light" />

      <Text style={styles.categoria}>🏎️ SUPER TRUNFO — FÓRMULA 1</Text>

      <View style={styles.carta}>

        <View style={styles.cabecalhoCarta}>
          <Text style={styles.nomePiloto}>{piloto.name}</Text>
          <Text style={styles.equipe}>{piloto.team}</Text>
        </View>

        <Image
          source={piloto.image}
          style={styles.imagemPiloto}
          resizeMode="cover"
        />

        <View style={styles.infos}>

          {/* País */}
          <View style={styles.linhaInfo}>
            <Text style={styles.rotulo}>PAÍS</Text>
            <Text style={styles.valor}>{piloto.country}</Text>
          </View>

          <View style={styles.linhaInfo}>
            <Text style={styles.rotulo}>EQUIPE</Text>
            <Text style={styles.valor}>{piloto.team}</Text>
          </View>

          <View style={styles.linhaInfo}>
            <Text style={styles.rotulo}>NÍVEL</Text>
            <Text style={styles.estrelas}>{renderEstrelas(piloto.stars)}</Text>
          </View>

          <View style={styles.divisor} />

          <Text style={styles.descricao}>{piloto.description}</Text>

        </View>
      </View>

      <Text style={styles.rodape}>UNISATC · Alexandre Tibes</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fundoScroll: {
    backgroundColor: '#0f0f0f',
  },

  tela: {
    flexGrow: 1,
    backgroundColor: '#0f0f0f',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 20,
  },

  categoria: {
    color: '#e10600',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 20,
  },

  carta: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#1c1c1e',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#e10600',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 14,
    borderWidth: 1.5,
    borderColor: '#e10600',
  },

  cabecalhoCarta: {
    backgroundColor: '#e10600',
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
  },

  nomePiloto: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  equipe: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 0.5,
  },

  imagemPiloto: {
    width: '100%',
    height: 260,
    backgroundColor: '#2a2a2a',
  },

  infos: {
    padding: 20,
  },

  linhaInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#2c2c2e',
  },

  rotulo: {
    color: '#8e8e93',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },

  valor: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    maxWidth: '65%',
    textAlign: 'right',
  },

  estrelas: {
    fontSize: 18,
  },

  divisor: {
    height: 1,
    backgroundColor: '#e10600',
    marginVertical: 16,
    opacity: 0.5,
  },

  descricao: {
    color: '#aeaeb2',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    fontStyle: 'italic',
  },

  rodape: {
    marginTop: 28,
    color: '#3a3a3c',
    fontSize: 11,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
});
