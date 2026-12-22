export default {
  testEnvironment: 'node',
  roots: ['<rootDir>/__tests__'],
  testMatch: ['**/*.test.js'],
  transform: {
    '^.+\\.m?js$': ['babel-jest', { configFile: './babel.config.cjs' }],
  },
};
