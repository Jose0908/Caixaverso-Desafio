import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  Keyboard,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Produto } from '@/types/Produto';
import { cores, global } from '@/styles';

type Props = {
  produto: Produto;
};

const ListaProduto = ({ produto }: Props) => {
  const router = useRouter();
  const animacao = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(animacao, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(animacao, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handlePress = () => {
    Keyboard.dismiss();
    router.push({
      pathname: '/simularProdutos/[id]',
      params: { id: produto.id },
    });
  };

  return (
    <View style={styles.cardWrapper}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
      >
        <Animated.View style={[styles.card, { transform: [{ scale: animacao }] }]}>
          <Text style={[global.texto, { fontWeight: '600' }]}>{produto.nome}</Text>
          <Text style={[global.texto, { color: cores.turquesa }]}>
            {produto.juros}% a.a.
          </Text>
          <Text style={[global.texto, { color: cores.greyScale70 }]}>
            {produto.prazo} {produto.prazo === 1 ? 'mês' : 'meses'}
          </Text>
        </Animated.View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  cardWrapper: {
    shadowColor: cores.preto,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    borderRadius: 12,
    marginBottom: 16,
    marginHorizontal: 8,
  },
  card: {
    backgroundColor: cores.fundo,
    borderRadius: 12,
    padding: 16,
  },
});

export default ListaProduto;
