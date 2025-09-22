import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import BarraPesquisa from './BarraPesquisa';
import { global, cores } from '@/styles';

type HeaderProps = {
  totalProdutos: number;
  busca: string;
  setBusca: (texto: string) => void;
  aoAbrirFiltro: () => void;
  ordenacao: { campo: 'nome' | 'juros' | 'prazo'; asc: boolean };
  setOrdenacao: (ordenacao: { campo: 'nome' | 'juros' | 'prazo'; asc: boolean }) => void;
};

const ListaHeader = ({
  totalProdutos,
  busca,
  setBusca,
  aoAbrirFiltro,
  ordenacao,
  setOrdenacao,
}: HeaderProps) => {
  const toggleOrdenacao = (campo: 'nome' | 'juros' | 'prazo') => {
    if (ordenacao.campo === campo) {
      setOrdenacao({ campo, asc: !ordenacao.asc });
    } else {
      setOrdenacao({ campo, asc: true });
    }
  };

  const campos = ['nome', 'juros', 'prazo'] as const;

  return (
    <View style={styles.container}>
      <BarraPesquisa valor={busca} aoMudarTexto={setBusca} placeholder="Buscar produtos..." />

      <View style={styles.cabecalhoContainer}>
        <View style={styles.info}>
          <Text style={global.subTitulo}>Produtos</Text>
          <Text style={global.infoValor}>{totalProdutos} produtos encontrados</Text>
        </View>

        <Pressable testID="filtro-btn" onPress={aoAbrirFiltro} style={{ marginLeft: 12 }}>
          <MaterialIcons name="filter-list" size={24} color={cores.greyScale130} />
        </Pressable>
      </View>

      <View style={styles.segmentContainer}>
        {campos.map((campo) => {
          const ativo = ordenacao.campo === campo;
          const label = campo === 'juros' ? 'Valor' : campo.charAt(0).toUpperCase() + campo.slice(1);
          return (
            <Pressable
              key={campo}
              testID={`segment-${label}`}
              style={styles.segment}
              onPress={() => toggleOrdenacao(campo)}
            >
              <View style={styles.segmentTextoContainer}>
                <Text
                  style={[
                    global.texto,
                    ativo && { color: cores.turquesa, fontFamily: 'CAIXAStd-Bold' },
                  ]}
                >
                  {label}
                </Text>
                {ativo && (
                  <MaterialIcons
                    testID="ordenacao-icon"
                    name={ordenacao.asc ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                    size={16}
                    color={cores.turquesa}
                    style={styles.segmentIcon}
                  />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: 8 },
  cabecalhoContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  info: { marginBottom: 4 },
  segmentContainer: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 12 },
  segment: { paddingHorizontal: 8, paddingVertical: 4 },
  segmentTextoContainer: { position: 'relative', flexDirection: 'row', alignItems: 'center' },
  segmentIcon: { position: 'absolute', right: -18, top: 6 },
});

export default ListaHeader;
