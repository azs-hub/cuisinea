/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'jsdom',
  // jsdom defaults to the browser build of Vue / Test Utils, which expects a global Vue
  testEnvironmentOptions: { customExportConditions: ['node', 'node-addons'] },
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.spec.ts'],
  moduleFileExtensions: ['js', 'ts', 'json', 'vue'],
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
    '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.jest.json' }],
    '^.+\\.m?js$': 'babel-jest',
  },
  // PrimeVue packages ship ESM only, so they must go through babel-jest
  transformIgnorePatterns: ['/node_modules/(?!(@primevue|@primeuix|primevue|reka-ui|@vueuse|ohash)/)'],
  moduleNameMapper: {
    '\\.(css|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|svg|webp)$': '<rootDir>/jest.fileMock.cjs',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFiles: ['<rootDir>/jest.setup.ts'],
  clearMocks: true,
  collectCoverage: false,
  collectCoverageFrom: ['src/**/*.vue', 'src/**/*.ts', '!src/**/*.d.ts', '!src/**/__tests__/**'],
  coverageReporters: ['text', 'json', 'html'],
}
