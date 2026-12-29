import { MantineProvider } from '@mantine/core'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import App from './App.tsx'

test('показує назву магазину в заголовку', () => {
  const html = renderToStaticMarkup(
    <MantineProvider>
      <App />
    </MantineProvider>,
  )

  expect(html).toMatch(/<h1[^>]*>Мій магазин<\/h1>/)
})
