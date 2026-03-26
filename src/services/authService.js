import { auth, db } from '../firebase/firebase'
//el usuario esta guardado en dos bases distintas en firebase

import { 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
}from 'firebase/auth'

import { doc, setDoc, getDoc } from 'firebase/firestore'

export const register = async (email, password, nombre) => {
    const userCredentials = await createUserWithEmailAndPassword(auth, email, password)

    const user = userCredentials.user

    await setDoc(doc(db, 'usuarios', user.uid), {
        nombre: nombre,
        rol: 'user' 
    })

    return user
}

export const login = async (email, password) => {
    const userCredentials = await signInWithEmailAndPassword(auth, email, password)

    return userCredentials.user 
}

export const logout = async () => {
    await signOut(auth)
}

                            // uid  = user id
export const getUserRol = async (uid) => {
    const docRef = doc(db, 'usuarios', uid)
    const docSnap = await getDoc(docRef)

    //funcion exists devuelve un booleano
    if(docSnap.exists()) {
        return docSnap.data().rol
    }

    return null
}

export const getUserProfile = async (uid) => {
    const docRef = doc(db, 'usuarios', uid)
    const docSnap = await getDoc(docRef)

    if(docSnap.exists()) {
        return docSnap.data()
    }

    return null
}  //en este caso repetir el codigo nos da más contexto de lo que estamos obteniendo (por los nombres)  (diferencia solo en el 'rol)


