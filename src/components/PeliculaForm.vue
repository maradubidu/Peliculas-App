<template>
    <form @submit.prevent="submitForm" class="mb-5">
        <div class="row">
            <div class="mb-3 col">
                <label class="form-label">Nombre</label>
                <input type="text" class="form-control" v-model="nombre" required>
            </div>
            <div class="mb-3 col">
                <label class="form-label">Año</label>
                <input type="number" class="form-control" v-model="year" required>
            </div>
            <div class="mb-3 col">
                <label class="form-label">Url Poster</label>
                <input type="text" class="form-control" v-model="poster" required>
            </div>
        </div>
        <div class="row">
            <div class="mb-3 col">
                <label class="form-label">Reparto</label>
                <select class="form-select" multiple v-model="actoresSeleccionados">
                    <option v-for="actor in actoresOrdenados" :key="actor.id" :value="actor.id">
                        {{ actor.nombre }}
                    </option>
                </select>
            </div>
            <div class="mb-3 col">
                <label class="form-label">Géneros</label>
                <select class="form-select" multiple v-model="generosSeleccionados">
                    <option v-for="genero in generosOrdenados" :key="genero.id" :value="genero.id">
                        {{ genero.nombre }}
                    </option>
                </select>
            </div>
        </div>
        <div class="d-grid d-md-flex justify-content-md-end my-2">
            <button class="btn btn-primary ">Guardar</button>  
        </div>
    </form>
</template>

<script setup>
    import { ref, watch, computed } from 'vue'
// watch, que pasa si se modifica esa pelicula, estar atentos a si hay algún cambio
//si es que cambia el valor del v-model. Normalmente partimos con un string vacio, pero si editamos algo, ese string ya no esta vacio

    const props = defineProps({
        pelicula: Object,
        actores: Array,
        generos: Array
    })

    const actoresOrdenados = computed(() => {
        //    "..."  copia elementos de un arreglo
        return[...props.actores].sort((a,b) => a.nombre.localeCompare(b.nombre))
    })

    const generosOrdenados = computed(() => {
        return[...props.generos].sort((a,b) => a.nombre.localeCompare(b.nombre))
    })

    const emit = defineEmits('guardar')

    const nombre = ref('')
    const year = ref(null)   //porque es un dato numerico
    const poster = ref('')
    const actoresSeleccionados = ref([])
    const generosSeleccionados = ref([])



    watch(() => props.pelicula, (nuevaPelicula) => {
        if(nuevaPelicula) {
            nombre.value = nuevaPelicula.nombre
            poster.value = nuevaPelicula.poster
            year.value = nuevaPelicula.year
            actoresSeleccionados.value = nuevaPelicula.actores || []
            generosSeleccionados.value = nuevaPelicula.generos || []   //por si alguien no sabe el genero o los actores y lo deja vacio
        }else{
            nombre.value = ''
            poster.value = ''
            year.value = null
            actoresSeleccionados.value = []
            generosSeleccionados.value = []
        }
    })

    const resetForm = () => {
        nombre.value = ''
        poster.value = ''
        year.value = null
        actoresSeleccionados.value = []
        generosSeleccionados.value = []
    }

    const submitForm = () => {
        emit('guardar', {
            nombre: nombre.value,
            poster: poster.value,
            year: year.value,
            actores: actoresSeleccionados.value,
            generos: generosSeleccionados.value
        })
        resetForm()
    }
</script>

<style scoped>

.form-select{
    height: 150px;
}
</style>