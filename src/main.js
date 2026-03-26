import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './stores'
import { VueFire, VueFireFirestoreOptionsAPI } from 'vuefire'
import { firebaseApp } from './firebase/firebase'
    //importamos estos paquetes para que al refrescar la pagina no se salga la sesion
import { auth } from './firebase/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { getUserProfile, logout } from './services/authService'


import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

import './assets/css/main.css'


const app = createApp(App)

app.use(router)
app.use(store)
app.use(VueFire, {
    firebaseApp,
    modules: [
        VueFireFirestoreOptionsAPI()
    ]
})

//  funcion para mantener la seson iniciada aunque refresquemos la pagina
onAuthStateChanged(auth, async(user) => {
    if(user) {
        store.commit('setUser', user)
        const profile = await getUserProfile(user.uid)
        if(profile){
            store.commit('setUserProfile', profile)
            store.commit('setRol', profile.rol)
        }
    }else {
        store.commit('logout')
    }
})

app.mount('#app')
