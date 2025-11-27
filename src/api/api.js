export async function fetchPokemons(limit = 6, offset = 0) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`)
  const data = await res.json()

  const detailed = await Promise.all(
    data.results.map(async (p) => {
      const detailsRes = await fetch(p.url)
      if (!detailsRes.ok) return null
      return await detailsRes.json()
    })
  )

  return detailed.filter(p => p !== null)
}