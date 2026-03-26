<template>
    <div class="mb-5 pb-5" v-if="pelicula"> 
        <!-- v-if porque teniamos un problema de orden, se nos desconfiguraba la pagina porque intentaba tomar el dato antes de que se creara -->
        <h2 class="text-center my-5 py-5 display-5 fw-bold">🍿{{ pelicula.nombre }}🍿</h2>
        <div class="row justify-content-around mb-5">
            <div class="col-4">
                <img :src="pelicula.poster" :alt="pelicula.nombre" class="w-100">
            </div>
            <div class="col-4">
                <p class="mb-5 fs-2"><strong>Año Estreno: </strong>{{ pelicula.year }}</p>
                <h5 class="fw-bold">Full Cast</h5>
                <ul class="list-group list-group-flush mb-5">
                    <li class="list-group-item" v-for="actor in getNombreActores()" :key="actor">{{ actor }}</li>
                </ul>
                <h5 class="fw-bold">Géneros</h5>
                <ul class="list-group list-group-flush mb-5">
                    <li class="list-group-item" v-for="genero in getNombreGeneros()" :key="genero">{{ genero }}</li>
                </ul>
            </div>
        </div>
        <div class="text-center">
            <button @click="volver" class="btn btn-outline-secondary px-4">Volver</button>
        </div>
    </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue'

    //para poder user la RUTA, y para poder usar el ROUTER
    import { useRoute, useRouter } from 'vue-router';
    import { getPeliculas } from '@/services/peliculaService';
    import { getActores } from '@/services/actorService';
    import { getGeneros } from '@/services/generoService';

    const route = useRoute() 
    const router = useRouter()
    const volver = () => {
        router.back()  //pagina anterior en el historial
    }

    const pelicula = ref(null)
    const actores = ref([])
    const generos = ref([])

    const cargarDatos = async () => {
        try {
            const peliculas = await getPeliculas()
            // const data = await getPeliculas()
            //                            p de pelicula /  el id que tenemos en la ruta
            pelicula.value = peliculas.find(p => p.id === route.params.id)
            // actores.value = await getActores()
            // generos.value = await getGeneros()
            
            const dataActor = await getActores()
            const dataGenero = await getGeneros()
            actores.value = dataActor.sort((a,b) => a.nombre.localeCompare(b.nombre))
            generos.value = dataGenero.sort((a,b) => a.nombre.localeCompare(b.nombre))
        } catch (error) {
            console.error('Error al cargar los datos', error)
        }
    }

    onMounted(cargarDatos)

    const getNombreActores = () => {
        if(!pelicula.value.actores) return []

        return actores.value 
            .filter(actor => pelicula.value.actores.includes(actor.id))
            .map(actor => actor.nombre)
    }

    const getNombreGeneros = () => {
        if(!pelicula.value.generos) return []

        return generos.value 
            .filter(genero => pelicula.value.generos.includes(genero.id))
            .map(genero => genero.nombre)
    }
</script>

<style scoped></style>