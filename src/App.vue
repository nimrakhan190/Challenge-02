<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue'
import MovieCard from './components/MovieCard.vue'
import type { Movie, Genre } from './types'

import {
  fetchPopularMovies,
  fetchGenres,
  searchMovies
} from './tmdb'

const movies = ref<Movie[]>([])
const genres = ref<Genre[]>([])
const watchlist = ref<Movie[]>([])

const searchQuery = ref('')
const loading = ref(false)

let timeout: number

async function loadData() {
  try {
    movies.value = await fetchPopularMovies()
    genres.value = await fetchGenres()
  } catch(error){
    console.log(error)
  }
}

function toggleWatchlist(movie: Movie){

const exists = watchlist.value.find(
m => m.id === movie.id
)

if(exists){

watchlist.value =
watchlist.value.filter(
m => m.id !== movie.id
)

}else{

watchlist.value.push(movie)

}

localStorage.setItem(
'watchlist',
JSON.stringify(
watchlist.value
)

)

}

function clearWatchlist(){

watchlist.value=[]

localStorage.removeItem(
'watchlist'
)

}

onMounted(() => {

loadData()

const savedWatchlist =
localStorage.getItem(
'watchlist'
)

if(savedWatchlist){

watchlist.value =
JSON.parse(
savedWatchlist
)

}

})

watch(searchQuery, (newQuery) => {

loading.value=true

clearTimeout(timeout)

timeout = window.setTimeout(async () => {

try{

movies.value=await searchMovies(
newQuery
)

}
catch(error){

console.log(error)

}
finally{

loading.value=false

}

},500)

})

const averageRating = computed(() => {

if(watchlist.value.length===0){
return 0
}

const total=watchlist.value.reduce(
(sum,movie)=>
sum + movie.vote_average,
0
)

return (
total /
watchlist.value.length
).toFixed(1)

})

</script>

<template>

<div class="container">

<h1>Movie Browser</h1>

<div class="watchlist-panel">

<h2>
Watchlist:
{{watchlist.length}}
</h2>

<p>
Average Rating:
{{averageRating}}
⭐
</p>

<button
v-if="watchlist.length"
@click="clearWatchlist"
>
Clear All
</button>

<p
v-else
>
No movies saved
</p>

<div
v-if="watchlist.length"
class="saved-movies"
>

<h3>Saved Movies</h3>

<div
v-for="movie in watchlist"
:key="movie.id"
class="saved-item"
>

<span>
{{ movie.title }}
</span>

<button
@click="toggleWatchlist(movie)"
>
Remove
</button>

</div>

</div>

</div>

<input
v-model="searchQuery"
type="text"
placeholder="Search movies..."
class="search"
/>

<div
v-if="loading"
class="loader"
>
Loading...
</div>

<p
v-else-if="
movies.length===0
"
>
No movies found
</p>

<div class="movies-grid">

<MovieCard
v-for="movie in movies"
:key="movie.id"
:movie="movie"
:genres="genres"
:isInWatchlist="watchlist.some(m=>m.id===movie.id)"
@toggleWatchlist="toggleWatchlist"
/>

</div>

</div>

</template>

<style scoped>

.container{
padding:20px;
background:#111;
min-height:100vh;
color:white;
}

.movies-grid{
display:grid;
grid-template-columns:repeat(auto-fill,minmax(220px,1fr));
gap:20px;
}

.search{

width:100%;
padding:12px;
margin:20px 0;
border-radius:10px;
border:none;
font-size:16px;

}

.watchlist-panel{

background:#1a1a1a;
padding:20px;
margin:20px 0;
border-radius:12px;

}

.loader{

text-align:center;
padding:20px;
font-size:20px;
font-weight:bold;
color:#e50914;

animation:pulse 1s infinite;

}

@keyframes pulse{

0%{
opacity:0.4;
}

50%{
opacity:1;
}

100%{
opacity:0.4;
}

}

.saved-movies{

margin-top:20px;

}

.saved-item{

display:flex;
justify-content:space-between;
align-items:center;

padding:10px;
margin-top:10px;

background:#2a2a2a;

border-radius:8px;

}

.saved-item button{

background:#e50914;
color:white;
border:none;

padding:6px 12px;

border-radius:6px;
cursor:pointer;

}

.watchlist-panel button{

background:#e50914;
color:white;
border:none;

padding:8px 14px;

border-radius:8px;
cursor:pointer;

margin-top:10px;

}

.watchlist-panel button:hover{

opacity:0.8;

}

@media(max-width:768px){

.movies-grid{

grid-template-columns:
repeat(
auto-fill,
minmax(160px,1fr)
);

}

.container{

padding:12px;

}

h1{

font-size:28px;

}

.saved-item{

flex-direction:column;
gap:10px;
align-items:flex-start;

}

}

</style>