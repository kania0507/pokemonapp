<template>
  <div>
    <div class="header">
      <img src="./../assets/poke-ball.png" alt="Pokemon Logo" class="header-img" />
      <h1>Pokemon Explorer</h1>
    </div>
    <input
      type="text"
      v-model="searchQuery"
      placeholder="Search Pokemon..."
      :class="$style.searchInput"
    />
    <div class="type-filters">
      <button
        :class="{ active: selectedTypes.length == 0 }"
        @click="selectedType = ''"
      >
        Wszystkie
      </button>
      <button
        v-for="(color, type) in typeColors"
        :key="type"
        :style="{ backgroundColor: color }"
        :class="{ active: selectedTypes.includes(type) }"
        @click="toggleType(type)"
      >
        {{ type.charAt(0).toUpperCase() + type.slice(1) }}
      </button>
    </div>
    <div v-if="filteredPokemons.length === 0">Brak pokemonów do wyświetlenia</div>
    <div v-else :class="$style.grid">
      <PokemonCard 
        v-for="pokemon in filteredPokemons"
        :key="pokemon.id"
        :name="pokemon.name"  
        :pokemon="pokemon"
      />
    </div>
    <Pagination
      :page="page"
      :hasNextPage="hasNextPage"
      @next="nextPage"
      @prev="prevPage"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'
import { useQuery } from '@tanstack/vue-query'
import PokemonCard from './PokemonCard.vue'
import Pagination from './ui/Paginantion.vue'
import { fetchPokemons } from './../api/api.js'
import { typeColors } from '../utils/typeColors.js'


const pokemons = ref([])
const searchQuery = ref('')
const selectedType = ref('')
const selectedTypes = ref([])

const nextPage = () => {
  if (pokemonsData.value?.length === perPage) page.value += 1
}
const prevPage = () => {
  if (page.value > 1) page.value -= 1
}

onMounted(async () => {
  pokemons.value = await fetchPokemons(20)
  console.log(pokemons)
})

const filteredPokemons = computed(() => {
  if (!pokemons.value) return []

  return pokemons.value
    .filter(p => p && p.id)
    .filter(p =>
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
    .filter(p => {
      if (selectedTypes.value.length === 0) return true // brak filtra
      return p.types.some(t => selectedTypes.value.includes(t.type.name))
    })
})

function toggleType(type) {
  if (selectedTypes.value.includes(type)) {
    selectedTypes.value = selectedTypes.value.filter(t => t !== type)
  } else {
    selectedTypes.value.push(type)
  }
}
</script>

<style module>

.header-img {
  width: 48px;
  height: 48px;
  object-fit: contain;
}
h1 {
  color: #EE8130;
  margin: 0;
}
.grid {
  display: grid;
  gap: 16px;
  padding: 20px;
  width: 100%;
  max-width: 1200px;
  box-sizing: border-box;

  grid-template-columns: 1fr;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 992px) {
    grid-template-columns: repeat(3, 1fr);
  }
}

.searchInput {
  width: 100%;
  max-width: 30%;
  padding: 8px 12px;
  margin: 20px auto;
  border-radius: 20px;
  border: 0px;
  display: block;
  box-sizing: border-box;
  font-size: 16px;
}
.type-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0 0.5rem;
  background-color: #222;
  border-radius: 0.5rem;
  user-select: none;
}

.type-filters button {
  border: 1.8px solid white;
  border-radius: 12px;
  padding: 0;
  font-weight: 600;
  font-size: 0.85rem;
  color: white;
  cursor: pointer;
  background-color: transparent;
  transition: 
    background-color 0.3s ease, 
    color 0.3s ease,
    box-shadow 0.2s ease;
  text-shadow: 0 0 2px rgba(0,0,0,0.6);
}

.type-filters button:hover {
  box-shadow: 0 0 8px white;
  background-color: rgba(255,255,255,0.15);
}

</style>
<style scoped>
.header {
  display: flex;
  align-items: center;
  gap: 8px;
}
.type-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 0 0.5rem;
  background-color: #222;
  border-radius: 0.5rem;
  user-select: none;
  button.active {
    border: 2.5px solid white;
    box-shadow: 0 0 10px white;
    color: white;
    font-weight: 700;
    text-shadow: 0 0 5px white;
  }
}
</style>