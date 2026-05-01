import type { ReactElement } from 'react'

export function meta(/*{}: Route.MetaArgs*/) {
  return [
    { title: 'ZRun corridas' },
    { name: 'description', content: 'Seu portal de corridas' }
  ]
}

export default function Page(): ReactElement {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Home page</h1>
    </div>
  )
}
