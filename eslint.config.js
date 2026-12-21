import neostandard from 'neostandard'

export default [
  ...neostandard({ ts: true, env: ['browser', 'node'], globals: ['context'] }),
  { ignores: ['dist', 'coverage', 'sources'] }
]
