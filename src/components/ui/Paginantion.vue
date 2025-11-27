<template>
  <div :class="$style.pagination">
    <button @click="$emit('prev')" :disabled="page === 1">Poprzednia</button>
    <span>Strona {{ page }}</span>
    <button @click="$emit('next')" :disabled="!hasNextPage">Następna</button>
  </div>
</template>

<script setup>
defineProps({
  page: { type: Number, required: true },
  hasNextPage: { type: Boolean, required: true }
})
</script>

<style module>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin: 20px 0;
}

.pagination button {
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  background-color: #ccc;
  color: white;
  cursor: pointer;
  transition: background 0.2s;
}

.pagination button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>