import { createRouter, createWebHistory } from 'vue-router'
import store from '../stores'
import ActoresView from '@/views/ActoresView.vue'
import DetallePelicula from '@/views/DetallePelicula.vue'
import GenerosView from '@/views/GenerosView.vue'
import LoginView from '@/views/LoginView.vue'
import PeliculasView from '@/views/PeliculasView.vue'
import RegisterView from '@/views/RegisterView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/peliculas'
    },
    {
      path: '/peliculas',
      component: PeliculasView
    },
    {
      path: '/peliculas/:id',
      component: DetallePelicula,
      meta: { requieresAuth: true }
    },
    {
      path: '/actores',
      component: ActoresView,
      meta: { requieresAuth: true, requieresAdmin: true }  //requerimos autorizacion (estar logeados y ser admin)
    },
    {
      path: '/generos',
      component: GenerosView,
      meta: { requieresAuth: true, requieresAdmin: true }  //requerimos autorizacion (estar logeados y ser admin)
    },
    {
      path: '/register',
      component: RegisterView
    },
    {
      path: '/login',
      component: LoginView
    }
  ],
})

//    antes de que entremos a la ruta, se evalua  (si estamos o no logeados)
router.beforeEach((to) => {
  const user = store.state.user
  const rol = store.state.rol

  if(to.meta.requieresAuth && !user) {  //si no estamos logeados nos devuelve a login
    // alert('Debes estar logeado para entrar a esta página')  lo cambiamos a un mensaje más bonito
    store.commit('setErrorMessage', 'Debes estar logeado para acceder a esta página')
    return '/login'
  }

  if(to.meta.requieresAdmin && rol !== 'admin'){ //no basta con estar logeado, tienes q ser administrador
    store.commit('setErrorMessage', 'No tienes autorizacion para ver esta página')   //con lo que hicimos en index store, ahora podemos poner y modificar mensajes dependiendo de la necesidad
    return '/peliculas'
  }  
})

export default router
