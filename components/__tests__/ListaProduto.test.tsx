import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ListaProduto from '../ListaProduto';
import { Produto } from '@/types/Produto';

const pushMock = jest.fn();
jest.mock('expo-router', () => {
  return {
    useRouter: () => ({
      push: jest.fn(), 
    }),
  };
});


describe('ListaProduto', () => {
  const produto: Produto = {
    id: '1',
    nome: 'Empréstimo Pessoal',
    juros: 2.5,
    prazo: 12,
  };

  it('deve renderizar nome, juros e prazo corretamente', () => {
    const { getByText } = render(<ListaProduto produto={produto} />);

    expect(getByText(produto.nome)).toBeTruthy();
    expect(getByText(`${produto.juros}% a.a.`)).toBeTruthy();
    expect(getByText(`${produto.prazo} meses`)).toBeTruthy();
  });
});
