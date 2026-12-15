#!/usr/bin/env node
'use strict';

/**
 * Calculadora CLI com as quatro operações básicas:
 *   - add:      adição         (ex.: node src/calculator.js add 2 3)
 *   - subtract: subtração      (ex.: node src/calculator.js subtract 5 2)
 *   - multiply: multiplicação  (ex.: node src/calculator.js multiply 4 3)
 *   - divide:   divisão        (ex.: node src/calculator.js divide 8 2)
 */

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

const operations = { add, subtract, multiply, divide };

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

module.exports = { add, subtract, multiply, divide };
