<template>
    <h2 class="text-center my-5">Gestionar Actores & Actrices</h2>
    <Actorform 
        
        :actor="actorSeleccionado"
        @guardar="guardarActor"
    />

    <table class="table table-striped table-hover mb-5">
        <thead>
            <tr>
                <th>Nombre</th>
                <th class="text-end">Acciones</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="actor in actores" :key="actor.id">
                <td>{{ actor.nombre }}</td>
                <td class="text-end">
                    <a href="#" class="btn btn-primary btn-sm me-3" @click="editActor(actor)">Editar</a>
                    <button class="btn btn-danger btn-sm me-3" @click="removeActor(actor.id)">Eliminar</button>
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
        getActores,
        createActor,
        updateActor,
        deleteActor,
    } from '@/services/actorService';
    import Actorform from '@/components/Actorform.vue';

    const actores = ref([])
    const actorSeleccionado = ref(null)
    const isEditing = ref(false)


    const cargarActores = async () => {
        try {
            // actores.value = await getActores()    /original, sin ordenar actores
            const data = await getActores()
            console.log(data)
            actores.value = data.sort((a,b) => a.nombre.localeCompare(b.nombre))

        } catch (error) {
            console.error('Error al cargar los actores', error)
        }
    }


    onMounted(cargarActores)

    const guardarActor = async (actor) => {
        if (isEditing.value) {
            await updateActor(actorSeleccionado.value.id, actor)
        }else {
            await createActor(actor)
        }

        actorSeleccionado.value = null
        isEditing.value = false

        await cargarActores()
    }

    const editActor = (actor) => {
        actorSeleccionado.value = actor
        isEditing.value = true
    }

    const removeActor = async (id) => {
        if (!confirm('¿Seguro/a que deseas eliminar este actor/actriz?')) return
        await deleteActor(id)
        cargarActores()
    }
</script>

<style scoped></style>