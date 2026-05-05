<script setup>
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import MovieList from '../components/MovieList.vue';
import { useMovies } from '../composables/useMovies';

const router = useRouter();
const { movies, error, loading, buscar } = useMovies();

const textoBusca = ref('');

watch(textoBusca, (novoTexto) => {
  if (novoTexto.length > 2) { 
    buscar(novoTexto);
  } else if (novoTexto.length === 0) {
    buscar('batman'); 
  }
});

// Ao clicar no filme, o Router leva pra página de detalhes
const irParaDetalhes = (idDoFilme) => {
  router.push(`/${idDoFilme}`);
};
</script>

<template>
  <div class="home-container">
    <header class="app-header">
      <h1>CineSéries <span class="highlight">API</span></h1>
      
      <div class="search-box">
        <input 
          v-model="textoBusca" 
          type="text" 
          placeholder="Digite o nome do filme e ele aparece..." 
        />
      </div>
    </header>

    <main class="app-content">
      <p v-if="loading" class="state-message">Procurando...</p>
      <p v-else-if="error" class="state-message error">Erro: {{ error }}</p>
      
      <MovieList v-else :movies="movies" @selecionar-filme="irParaDetalhes" />
    </main>
  </div>
</template>

<style scoped>
.app-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-top: 2rem;
}

.app-header h1 {
  font-size: 3.5rem;
  margin: 0 0 1.5rem 0;
  font-weight: 800;
  letter-spacing: -1px;
}

.highlight {
  color: var(--primary-color);
}

.search-box {
  max-width: 500px;
  margin: 0 auto;
}

.search-box input {
  width: 100%;
  padding: 1rem 1.5rem;
  border-radius: 50px;
  border: 2px solid #333;
  background-color: #1e1e24;
  color: white;
  font-size: 1.1rem;
  font-family: inherit;
  outline: none;
  transition: border-color 0.3s;
}

.search-box input:focus {
  border-color: var(--primary-color);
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
</style>
