<template>
  <div class="">
    <PokemonList />
  </div>
</template>

<script setup>
import PokemonList from './components/PokemonList.vue'
</script>

<style scoped>
html, body, #app {
  height: 100%;
  width: 100%;
  margin: 0;
  padding: 0;
  font-family: 'Arial', sans-serif;
  background-color: #fff;
}

#app {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100%;
}

.title {
  margin: 20px 0;
  font-size: 2rem;
  color: #000;
}
</style>
