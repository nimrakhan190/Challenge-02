<script setup lang="ts">
import { computed } from 'vue'
import type { Movie, Genre } from '../types'
import { getPosterUrl } from '../tmdb'

const props = defineProps<{
  movie: Movie
  genres: Genre[]
  isInWatchlist: boolean
}>()

const emit = defineEmits<{
  toggleWatchlist: [movie: Movie]
}>()

const genreNames = computed(() => {
  return props.movie.genre_ids
    .slice(0, 3) // sirf 3 genres dikhao
    .map(id => {
      const genre = props.genres.find(g => g.id === id)
      return genre ? genre.name : ''
    })
    .filter(name => name !== '')
})

const releaseYear = computed(() => {
  if (!props.movie.release_date) return 'N/A'
  return props.movie.release_date.split('-')[0]
})

const starRating = computed(() => {
  const stars = Math.round(props.movie.vote_average / 2)
  return '★'.repeat(stars) + '☆'.repeat(5 - stars)
})

function handleWatchlistClick() {
  emit('toggleWatchlist', props.movie)
}
</script>

<template>
  <div class="card">
    <div class="card-poster">
      <img
        :src="getPosterUrl(movie.poster_path)"
        :alt="movie.title"
        loading="lazy"
      />
      <button
        class="watchlist-btn"
        :class="{ 'in-watchlist': isInWatchlist }"
        @click="handleWatchlistClick"
      >
        {{ isInWatchlist ? '✓ Remove' : '+ Watchlist' }}
      </button>
    </div>

    <!-- Movie Info -->
    <div class="card-info">
      <h3 class="title">{{ movie.title }}</h3>
      
      <div class="meta">
        <span class="year">{{ releaseYear }}</span>
        <span class="rating">
          {{ starRating }} {{ movie.vote_average.toFixed(1) }}
        </span>
      </div>

      <div class="genres">
        <span
          v-for="genre in genreNames"
          :key="genre"
          class="genre-tag"
        >
          {{ genre }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: #1a1a1a;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(229, 9, 20, 0.3);
}

.card-poster {
  position: relative;
  aspect-ratio: 2/3;
}

.card-poster img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.watchlist-btn {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: #e50914;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.2s;
}

.watchlist-btn.in-watchlist {
  background: #333;
}

.watchlist-btn:hover {
  opacity: 0.85;
}

.card-info {
  padding: 12px;
}

.title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.year {
  color: #aaa;
  font-size: 13px;
}

.rating {
  color: #f5c518;
  font-size: 12px;
}

.genres {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.genre-tag {
  background: #2a2a2a;
  color: #ccc;
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 11px;
}
</style>