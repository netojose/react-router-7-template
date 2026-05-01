import { defineConfig } from '@kubb/core'
import { pluginOas } from '@kubb/plugin-oas'
import { pluginTs } from '@kubb/plugin-ts'
import { pluginClient } from '@kubb/plugin-client'

export default defineConfig({
  input: {
    path: './openapi.yaml'
  },
  output: {
    clean: true,
    path: './app/gen'
  },
  plugins: [
    pluginOas(),
    pluginTs(),
    pluginClient({
      output: {
        path: './clients/fetch',
        banner: '/* eslint-disable no-alert, no-console */',
        footer: ''
      },
      group: {
        type: 'tag',
        name: ({ group }) => group.toLocaleLowerCase()
      },
      pathParamsType: 'object',
      dataReturnType: 'full',
      importPath: '~/utils/clients/fetch.ts'
    })
  ]
})
