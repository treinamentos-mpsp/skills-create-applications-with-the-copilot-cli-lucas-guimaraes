#!/usr/bin/env node
'use strict';

/**
 * Calculadora CLI com as quatro operações básicas:
 *   - add:      addition       (ex.: node src/calculator.js add 2 3)
 *   - subtract: subtraction    (ex.: node src/calculator.js subtract 5 2)
 *   - multiply: multiplication (ex.: node src/calculator.js multiply 4 3)
 *   - divide:   division       (ex.: node src/calculator.js divide 8 2)
 *   - modulo:   resto da divisão (ex.: node src/calculator.js modulo 10 3)
 *   - power:    exponenciação  (ex.: node src/calculator.js power 2 8)
 *   - squareRoot: raiz quadrada de um número (somente como função exportada)
 */

function addition(a, b) {
  return a + b;
}

function subtraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const operations = {
  add: addition,
  subtract: subtraction,
  multiply: multiplication,
  divide: division,
  modulo,
  power,
};

function main(argv) {
  const [operation, rawA, rawB] = argv;

  if (!operations[operation] || rawA === undefined || rawB === undefined) {
    console.error('Uso: node src/calculator.js <add|subtract|multiply|divide> <número1> <número2>');
    return 1;
  }

  const a = Number(rawA);
  const b = Number(rawB);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Erro: os operandos devem ser números válidos.');
    return 1;
  }

  try {
    console.log(operations[operation](a, b));
    return 0;
  } catch (error) {
    console.error(`Erro: ${error.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { addition, subtraction, multiplication, division, modulo, power, squareRoot };
