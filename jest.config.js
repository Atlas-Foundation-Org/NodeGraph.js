/** @type {import('jest').Config} */
export default {
  testEnvironment: 'node',

  
  collectCoverage: true,
  coverageDirectory: 'coverage',

  
  moduleFileExtensions: ['js', 'mjs', 'cjs', 'ts', 'tsx', 'json', 'node'],

  
  transform: {},

  
  testPathIgnorePatterns: ['/node_modules/', '/dist/', '/build/'],

  
  verbose: true,
};