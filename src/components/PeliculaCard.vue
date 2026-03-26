<template>
    <div class="card shadow">
        <img :src="pelicula.poster" :alt="pelicula.nombre" class="card-img-top">
        <!-- <img src="https://m.media-amazon.com/images/M/MV5BMTQ2OTE1Mjk0N15BMl5BanBnXkFtZTcwODE3MDAwNA@@._V1_FMjpg_UX1000_.jpg" alt="pelicula.nombre" class="card-img-top"> -->
        <div class="card body">
            <h5 class="card-title ms-2 mt-2">
                {{ pelicula.nombre }} 
            </h5>
            <p class="card-text text-muted small ms-2">
                {{ pelicula.year }}
            </p>
            <p class="card-text text-center mb-2">
                <span class="me-3"> 🎭 Elenco: {{ pelicula.actores ? pelicula.actores.length : 0 }} </span>
                <span>🎬 Generos : {{ pelicula.generos ? pelicula.generos.length : 0 }}</span>
            </p>
        </div>
            <div class="d-flex flex-wrap justify-content-center gap-2 card-footer">
                <router-link v-if="!isAdmin" :to="`/peliculas/${pelicula.id}`" class="btn btn-info px-5">Detalles</router-link>
                <router-link v-if="isAdmin" :to="`/peliculas/${pelicula.id}`" class="btn btn-info btn-sm">Detalles</router-link>
                <a href="#formularioPeliculas" v-if="isAdmin && mostrar" @click="emit('edit', pelicula)" class="btn btn-primary btn-sm">Editar</a>
                <button v-if="isAdmin" @click="emit('delete', pelicula.id)" class="btn btn-danger btn-sm">Eliminar</button>
            </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';

    const store = useStore()

    const isAdmin = computed(() =>  store.state.rol === 'admin')

    const props = defineProps({
        pelicula: Object,
        mostrar: Boolean
    })

    const emit = defineEmits([
        'edit', 
        'delete'
    ])

</script>

<style scoped>


</style>