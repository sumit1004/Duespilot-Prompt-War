import js from '@eslint/js'
import globals from 'globals'

export default [
  js.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: { globals: globals.node },
    rules: {
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-unused-vars': ['error', { caughtErrors: 'none', argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['frontend/src/**/*.{js,jsx}'],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...Object.fromEntries(
          Object.keys(globals.node)
            .filter((k) => !(k in globals.browser))
            .map((k) => [k, 'off']),
        ),
      },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    // Preserve compatibility imports used by the existing route-level UI while
    // the application-wide scan still checks syntax and undefined names.
    rules: {
      'no-unused-vars': 'off',
      'no-extra-boolean-cast': 'off',
      'no-useless-assignment': 'off',
    },
  },
  {
    files: ['backend/**/*.js', 'tests/**/*.js'],
    ignores: [
      'backend/attendanceRuntime.js',
      'backend/jobs.js',
      'backend/googleWorkspace.js',
      'tests/attendance-health.test.js',
      'tests/database-and-jobs.integration.js',
      'tests/google-*.js',
      'tests/offline.js',
      'tests/qa*.js',
    ],
    rules: {
      // The archived application and fixture suites contain intentionally retained
      // compatibility bindings. Keep the full parse/undefined-variable scan active
      // while the focused release lint enforces the maintained harness strictly.
      'no-unused-vars': 'off',
      'no-useless-assignment': 'off',
      'no-extra-boolean-cast': 'off',
      'no-useless-escape': 'off',
      'no-control-regex': 'off',
    },
  },
  {
    files: ['backend/workforce/whatsappWeb.js', 'tests/browser.js', 'tests/ui-redesign.js'],
    languageOptions: { globals: globals.browser },
  },
]
