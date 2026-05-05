const API_KEY = "c1782381"; // A chave que você adicionou!

// 1. Função para buscar a lista de filmes (usamos o parâmetro "&s=")
export async function fetchMovies(nomeDoFilme = 'batman') {
  const BASE_URL = `http://www.omdbapi.com/?apikey=${API_KEY}&s=${nomeDoFilme}`;
  const response = await fetch(BASE_URL);
  
  if (!response.ok) {
    throw new Error(`Erro ${response.status}`);
  }

  const data = await response.json();
  return data.Search || [];
};

// 2. Nova função para buscar 1 filme específico (usamos o parâmetro "&i=" de ID)
export async function fetchMovieDetails(idDoFilme) {
  const BASE_URL = `http://www.omdbapi.com/?apikey=${API_KEY}&i=${idDoFilme}`;
  const response = await fetch(BASE_URL);
  
  if (!response.ok) {
    throw new Error(`Erro ${response.status}`);
  }

  return await response.json(); // Aqui ele retorna um objeto cheio de detalhes (Plot, Atores, etc)
};
