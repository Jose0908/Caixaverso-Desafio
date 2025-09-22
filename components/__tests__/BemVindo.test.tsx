import React from 'react';
import { render } from '@testing-library/react-native';
import BemVindo from '../BemVindo';

describe('BemVindo', () => {
  it('deve renderizar a foto e os textos corretamente', () => {
    const { getByText, getByTestId } = render(<BemVindo />);

    expect(getByText('Bem-vindo,')).toBeTruthy();
    expect(getByText('Lucas')).toBeTruthy();

    const imagem = getByTestId('avatar');
    expect(imagem).toBeTruthy();
    expect(imagem.props.source).toBeDefined();
  });
});
