'use strict';

const {
  addition: add,
  subtraction: subtract,
  multiplication: multiply,
  division: divide,
} = require('../calculator');

describe('add', () => {
  test('soma exemplo da imagem: 2 + 3 = 5', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('soma números negativos', () => {
    expect(add(-2, -3)).toBe(-5);
  });

  test('soma positivo com negativo', () => {
    expect(add(-2, 3)).toBe(1);
  });

  test('soma com zero retorna o próprio número', () => {
    expect(add(7, 0)).toBe(7);
  });

  test('soma números decimais', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });
});

describe('subtract', () => {
  test('subtrai exemplo da imagem: 10 - 4 = 6', () => {
    expect(subtract(10, 4)).toBe(6);
  });

  test('resultado negativo quando o segundo operando é maior', () => {
    expect(subtract(4, 10)).toBe(-6);
  });

  test('subtrai números negativos', () => {
    expect(subtract(-5, -3)).toBe(-2);
  });

  test('subtrai zero retorna o próprio número', () => {
    expect(subtract(7, 0)).toBe(7);
  });

  test('subtrai número de si mesmo resulta em zero', () => {
    expect(subtract(9, 9)).toBe(0);
  });
});

describe('multiply', () => {
  test('multiplica exemplo da imagem: 45 * 2 = 90', () => {
    expect(multiply(45, 2)).toBe(90);
  });

  test('multiplica por zero resulta em zero', () => {
    expect(multiply(123, 0)).toBe(0);
  });

  test('multiplica por um retorna o próprio número', () => {
    expect(multiply(8, 1)).toBe(8);
  });

  test('multiplica positivo por negativo resulta em negativo', () => {
    expect(multiply(-4, 3)).toBe(-12);
  });

  test('multiplica dois negativos resulta em positivo', () => {
    expect(multiply(-4, -3)).toBe(12);
  });

  test('multiplica números decimais', () => {
    expect(multiply(1.5, 2)).toBe(3);
  });
});

describe('divide', () => {
  test('divide exemplo da imagem: 20 / 5 = 4', () => {
    expect(divide(20, 5)).toBe(4);
  });

  test('divisão com resultado decimal', () => {
    expect(divide(7, 2)).toBe(3.5);
  });

  test('divide número negativo por positivo', () => {
    expect(divide(-10, 2)).toBe(-5);
  });

  test('divide por um retorna o próprio número', () => {
    expect(divide(9, 1)).toBe(9);
  });

  test('divide zero por número diferente de zero resulta em zero', () => {
    expect(divide(0, 5)).toBe(0);
  });

  test('lança erro ao dividir por zero', () => {
    expect(() => divide(1, 0)).toThrow('Divisão por zero não é permitida.');
  });

  test('lança erro ao dividir zero por zero', () => {
    expect(() => divide(0, 0)).toThrow('Divisão por zero não é permitida.');
  });
});
