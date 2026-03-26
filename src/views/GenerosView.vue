<template>
    <h2 class="text-center my-5">Gestionar Géneros</h2>
    
    <GeneroForm
        :genero="generoSeleccionado"
        @guardar="guardarGenero"
    />

    <table class="table table-striped table-hover mb-5">
        <thead>
                    <tr>
                        <th>Género</th>
                        <th class="text-end">Acciones</th>
                    </tr>
            </thead>
        <tbody>
            <tr v-for="genero in generos" :key="genero.id">
                <td>{{ genero.nombre }}</td>
                <td class="text-end">
                    <a href="#" class="btn btn-primary btn-sm me-3" @click="editGenero(genero)">Editar</a>
                    <button class="btn btn-danger btn-sm me-3" @click="removeGenero(genero.id)">Eliminar</button>
                </td>
            </tr>
        </tbody>
    </table>

        <div class="text-end">
            <a href="#" class="btn btn-outline-secondary px-3">↑</a>
        </div>
</template>

<script setup>
    import { ref, onMounted } from 'vue'
    import { 
        getGeneros,
        createGenero,
        updateGenero,
        deleteGenero,
    } from '@/services/generoService';
import GeneroForm from '@/components/GeneroForm.vue';

    const generos = ref([])
    const generoSeleccionado = ref(null)
    const isEditing = ref(false)

    const cargarGeneros = async () => {
        try {
            // generos.value = await getGeneros()
            const data = await getGeneros()
            console.log(data)
            generos.value = data.sort((a,b) => a.nombre.localeCompare(b.nombre))
        } catch (error) {
            console.error('Error al cargar los generos', error)
        }
    }

    onMounted(cargarGeneros)

    const guardarGenero = async (genero) => {
        if (isEditing.value) {
            await updateGenero(generoSeleccionado.value.id, genero)
        }else {
            await createGenero(genero)
        }

        generoSeleccionado.value = null
        isEditing.value = false

        await cargarGeneros()
    }

    const editGenero = (genero) => {
        generoSeleccionado.value = genero
        isEditing.value = true
    }

    const removeGenero = async (id) => {
        if (!confirm('¿Seguro/a que deseas eliminar este genero?')) return
        await deleteGenero(id)
        cargarGeneros()
    }
</script>

<style scoped></style>



