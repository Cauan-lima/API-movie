<script setup>
defineProps({
  movies: {
    type: Array,
    required: true,
  }
})

// Avisamos ao componente (o App.vue) quando um filme for clicado!
defineEmits(['selecionarFilme'])
</script>

<template>
  <div class="movie-grid">
    <!-- Adicionamos o @click para passar o ID do filme pra frente -->
    <div 
      v-for="movie in movies" 
      :key="movie.imdbID" 
      class="movie-card"
      @click="$emit('selecionarFilme', movie.imdbID)"
    >
      <div class="poster-wrapper">
        <img :src="movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=Sem+Poster'" :alt="movie.Title" class="poster" />
        <div class="movie-info-overlay">
          <h3>{{ movie.Title }}</h3>
          <p>{{ movie.Year }} • {{ movie.Type }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.movie-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 2rem;
  padding: 1rem;
}

.movie-card {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background: #1e1e24;
  cursor: pointer;
  position: relative;
}

.movie-card:hover {
  transform: translateY(-5px) scale(1.02);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5);
  z-index: 10;
}

.poster-wrapper {
  position: relative;
  aspect-ratio: 2 / 3;
  width: 100%;
}

.poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.movie-info-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.7) 60%, transparent 100%);
  padding: 2rem 1rem 1rem;
  color: white;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.movie-card:hover .movie-info-overlay {
  opacity: 1;
}

.movie-info-overlay h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
  font-weight: 600;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.8);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.movie-info-overlay p {
  margin: 0;
  font-size: 0.9rem;
  color: #ddd;
  text-transform: capitalize;
}
</style>
