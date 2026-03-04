export default {
  preset: 'ts-jest',
  testEnvironment: 'node',

  // Prevents test files within the 'dist' folder from running
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/dist/'],
};
