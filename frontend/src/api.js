//автоматизація взаємодії між React та Django. 
//автоматизує авторизацію та централізує налаштування запитів.

import axios from "axios"
import { ACCESS_TOKEN } from "./constants"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL //import anything that is specified in .env file
})

api.interceptors.request.use(
    (config) => {
        //look at local storage if we have an ACCESS_TOKEN
        const token = localStorage.getItem(ACCESS_TOKEN);
        //if we do we will add that as an authorization header to request
        if (token) {
            //pass JWT access token 
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

export default api