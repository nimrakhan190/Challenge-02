import type { Movie, TMDBResponse, Genre } from './types'

const API_KEY = '078123d1dbc262ab34c4f5487837721a'
const BASE_URL = 'https://api.themoviedb.org/3'

export function getPosterUrl(posterPath: string | null): string {
  if (posterPath === null) {
    return 'https://via.placeholder.com/500x750?text=No+Poster'
  }

  return `https://image.tmdb.org/t/p/w500${posterPath}`
}

export async function fetchPopularMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  )
  
  if (!response.ok) {
    throw new Error('Movies fetch nahi hui')
  }
  
  const data: TMDBResponse = await response.json()
  
  return data.results
}

export async function searchMovies(query: string): Promise<Movie[]> {
  if (query.trim() === '') {
    return fetchPopularMovies()
  }
  
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
  )
  
  if (!response.ok) {
    throw new Error('Search fail ho gayi')
  }
  
  const data: TMDBResponse = await response.json()
  return data.results
}

export async function fetchGenres(): Promise<Genre[]> {
  const response = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
  )
  
  if (!response.ok) {
    throw new Error('Genres fetch nahi hue')
  }
  
  const data = await response.json()
  return data.genres
}