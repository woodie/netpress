import neostandard from 'neostandard'

export default [
  ...neostandard({ ts: true, env: ['browser'] }),
  { ignores: ['public/periodic.js'] }
]
