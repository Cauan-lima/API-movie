<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { fetchMovieDetails } from '../services/movieService';

const route = useRoute();
const router = useRouter();

const filme = ref(null);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  const idDoFilme = route.params.id;
  try {
    filme.value = await fetchMovieDetails(idDoFilme);
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

const voltar = () => {
  router.push('/');
};
</script>

<template>
  <div class="details-container">
    <button class="back-btn" @click="voltar">← Voltar</button>

    <div v-if="loading" class="state-message">
      <p>Carregando informações do filme...</p>
    </div>

    <div v-else-if="error" class="state-message error">
      <p>Erro: {{ error }}</p>
    </div>

    <div v-else-if="filme" class="details-content">
      <img :src="filme.Poster !== 'N/A' ? filme.Poster : 'https://via.placeholder.com/300x450'" class="details-poster" />
      
      <div class="details-info">
        <h2>{{ filme.Title }}</h2>
        <p class="meta">{{ filme.Year }} • {{ filme.Runtime }} • ⭐ {{ filme.imdbRating }}</p>
        <p class="plot">{{ filme.Plot }}</p>
        
        <div class="details-grid">
          <p><strong>🎭 Gênero:</strong> {{ filme.Genre }}</p>
          <p><strong>🎬 Diretor:</strong> {{ filme.Director }}</p>
          <p><strong>🌟 Atores:</strong> {{ filme.Actors }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.details-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 0;
}

.back-btn {
  background: transparent;
  color: var(--primary-color);
  border: 1px solid var(--primary-color);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  cursor: pointer;
  font-family: inherit;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 2rem;
  transition: all 0.3s;
}

.back-btn:hover {
  background: var(--primary-color);
  color: white;
}

.details-content {
  background: var(--card-bg);
  border-radius: 16px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  box-shadow: 0 15px 30px rgba(0,0,0,0.5);
  animation: fade-in 0.4s ease-out;
}

@media (min-width: 600px) {
  .details-content {
    flex-direction: row;
  }
}

.details-poster {
  width: 100%;
  max-width: 300px;
  object-fit: cover;
  border-radius: 8px;
}

.details-info h2 {
  font-size: 2.5rem;
  margin: 0 0 0.5rem 0;
}

.meta {
  color: var(--primary-color);
  font-weight: 600;
  margin-bottom: 1.5rem;
}

.plot {
  line-height: 1.6;
  color: #ccc;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

.details-grid p {
  margin: 0.8rem 0;
  color: #ddd;
  font-size: 1.05rem;
}

.details-grid strong {
  color: white;
}

.state-message {
  text-align: center;
  font-size: 1.2rem;
  color: #888;
  margin-top: 2rem;
}

.error {
  color: var(--primary-color);
}

@keyframes fade-in {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
