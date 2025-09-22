import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Produto } from '../../types/Produto';
import { global } from '@/styles';
import { getProdutos } from '@/services/produtoService';
import ListaProduto from '@/components/ListaProduto';
import ListaHeader from '@/components/ListaHeader';
import BemVindo from '@/components/BemVindo';

const Produtos = () => {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [busca, setBusca] = useState('');
  const [produtosFiltrados, setProdutosFiltrados] = useState<Produto[]>([]);

  const [ordenacao, setOrdenacao] = useState<{
    campo: 'nome' | 'juros' | 'prazo';
    asc: boolean;
  }>({ campo: 'nome', asc: true });

  const campoMap = React.useMemo(
    () => ({
      nome: 'nome',
      juros: 'juros',
      prazo: 'prazo',
    }),
    []
  );

  useFocusEffect(
    useCallback(() => {
      getProdutos().then(setProdutos);
    }, [])
  );

  useEffect(() => {
    let filtrados = produtos;

    if (busca !== '') {
      filtrados = produtos.filter((p) =>
        p.nome.toLowerCase().includes(busca.toLowerCase())
      );
    }

    filtrados = filtrados.sort((a, b) => {
      const campo = campoMap[ordenacao.campo];
      let valorA: any = a[campo as keyof Produto];
      let valorB: any = b[campo as keyof Produto];

      if (typeof valorA === 'string') {
        valorA = valorA.toLowerCase();
        valorB = valorB.toLowerCase();
      }

      if (valorA < valorB) return ordenacao.asc ? -1 : 1;
      if (valorA > valorB) return ordenacao.asc ? 1 : -1;
      return 0;
    });

    setProdutosFiltrados([...filtrados]);
  }, [busca, produtos, ordenacao, campoMap]);

  return (
    <View style={global.container}>
      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            <BemVindo />

            <Text style={[global.titulo, { fontFamily: 'CAIXAStd-Bold' }]}>
              Produtos de empréstimo
            </Text>
            <ListaHeader
              totalProdutos={produtosFiltrados.length}
              busca={busca}
              setBusca={setBusca}
              ordenacao={ordenacao}
              setOrdenacao={setOrdenacao}
              aoAbrirFiltro={() => console.log('Abrir filtro')}
            />
          </View>
        }
        renderItem={({ item }) => <ListaProduto produto={item} />}
      />
    </View>
  );
};

export default Produtos;
