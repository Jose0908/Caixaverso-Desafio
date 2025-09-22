import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ListaHeader from '../ListaHeader';
import BarraPesquisa from '../BarraPesquisa';

jest.mock('../BarraPesquisa', () => {
  return jest.fn(() => null);
});

jest.mock('@expo/vector-icons', () => ({
  MaterialIcons: 'MaterialIcons',
}));

describe('ListaHeader', () => {
  const setBuscaMock = jest.fn();
  const aoAbrirFiltroMock = jest.fn();
  const setOrdenacaoMock = jest.fn();

  const defaultProps = {
    totalProdutos: 5,
    busca: 'teste',
    setBusca: setBuscaMock,
    aoAbrirFiltro: aoAbrirFiltroMock,
    ordenacao: { campo: 'nome', asc: true } as const,
    setOrdenacao: setOrdenacaoMock,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza corretamente barra de pesquisa e total de produtos', () => {
    const { getByText } = render(<ListaHeader {...defaultProps} />);

    expect(BarraPesquisa).toHaveBeenCalledWith(
      { valor: 'teste', aoMudarTexto: setBuscaMock, placeholder: 'Buscar produtos...' },
      undefined
    );

    expect(getByText('Produtos')).toBeTruthy();
    expect(getByText('5 produtos encontrados')).toBeTruthy();
  });

it('chama aoAbrirFiltro quando o botão de filtro é pressionado', () => {
    const { getByTestId } = render(<ListaHeader {...defaultProps} />);
    
    const filtro = getByTestId('filtro-btn');
    fireEvent.press(filtro);

    expect(aoAbrirFiltroMock).toHaveBeenCalled();
});

  it('alterna ordenação corretamente ao clicar nos segmentos', () => {
    const { getByText, rerender } = render(<ListaHeader {...defaultProps} />);

    const nomeSegment = getByText('Nome');
    const jurosSegment = getByText('Valor');
    const prazoSegment = getByText('Prazo');

    fireEvent.press(nomeSegment);
    expect(setOrdenacaoMock).toHaveBeenCalledWith({ campo: 'nome', asc: false });

    fireEvent.press(jurosSegment);
    expect(setOrdenacaoMock).toHaveBeenCalledWith({ campo: 'juros', asc: true });
    
    fireEvent.press(prazoSegment);
    expect(setOrdenacaoMock).toHaveBeenCalledWith({ campo: 'prazo', asc: true });
  });

  it('renderiza ícone de ordenação correto quando ativo', () => {
    const { queryAllByTestId } = render(
      <ListaHeader {...defaultProps} ordenacao={{ campo: 'juros', asc: true }} />
    );

    const icons = queryAllByTestId('ordenacao-icon');
    expect(icons.length).toBe(1);
    expect(icons[0].props.name).toBe('keyboard-arrow-up');

    const { queryAllByTestId: queryAllByTestId2 } = render(
      <ListaHeader {...defaultProps} ordenacao={{ campo: 'juros', asc: false }} />
    );

    const icons2 = queryAllByTestId2('ordenacao-icon');
    expect(icons2[0].props.name).toBe('keyboard-arrow-down');
  });
});
