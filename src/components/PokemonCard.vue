<template>
<div>
  <div v-if="!pokemon">Ładowanie...</div>
  <div v-else class="pokemon-card" :style="backgroundStyle">
    <img 
      :src="pokemon.sprites.other['official-artwork'].front_default" 
      :alt="pokemon.name" 
      class="pokemon-image"
    />
    <h3 class="pokemon-name">{{ pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1) }}</h3>
    <p class="pokemon-id">#{{ pokemon.id.toString().padStart(3, '0') }}</p>
    <div class="pokemon-types">
      <span 
        v-for="typeObj in pokemon.types" 
        :key="typeObj.slot" 
        class="type-pill"
      >
        {{ typeObj.type.name.charAt(0).toUpperCase() + typeObj.type.name.slice(1) }}
      </span>
    </div>
  </div>
</div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/vue'

const props = defineProps({
  pokemon: {
    type: Object,
    required: true
  }
})

const typeColors = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD"
}


const backgroundStyle = computed(() => {
  if (!props.pokemon || !props.pokemon.types) {
    return { backgroundColor: '#777' } // fallback
  }

  const types = props.pokemon.types.map(t => t.type.name)

  if (types.length === 1) {
    return { backgroundColor: typeColors[types[0]] || '#777' }
  } else {
    const gradientColors = types
      .map(type => typeColors[type] || '#777')
      .join(', ')
    return { background: `linear-gradient(135deg, ${gradientColors})` }
  }
})
</script>

<style scoped>
.pokemon-card {
  border-radius: 16px;
  padding: 16px;
  color: #fff;
  width: 200px;
  text-align: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;
}


.pokemon-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}

.pokemon-image {
  width: 120px;
  height: 120px;
  object-fit: contain;
  margin-bottom: 10px;
}

.pokemon-name {
  margin: 0;
  font-weight: bold;
  font-size: 1.2em;
}

.pokemon-id {
  margin: 5px 0;
  opacity: 0.8;
  font-family: monospace;
}

.pokemon-types {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.type-pill {
  background: rgba(255 255 255 / 0.3);
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 0.8em;
  user-select: none;
}
</style>