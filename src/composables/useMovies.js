import { ref, onMounted } from 'vue';
import { fetchMovies as fetchMoviesService } from '@/services/movieService';

export function useMovies() {
  const movies = ref([]);
  const loading = ref(true);
  const error = ref(null);

  const buscar = async (textoDaBusca) => {
    loading.value = true;
    error.value = null;
    try {
      movies.value = await fetchMoviesService(textoDaBusca);
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  onMounted(() => {
    buscar('batman');
  });

  return { 
    movies, loading, error, buscar
  };
}
