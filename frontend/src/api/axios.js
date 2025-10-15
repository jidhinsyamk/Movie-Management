
import axios from 'axios';

const API =axios.create({baseURL:"http://localhost:3000"})

API.interceptors.request.use((config)=>{
    const token=localStorage.getItem("token")
    // Don't add token for login and register endpoints
    if(token && !config.url.includes('/login') && !config.url.includes('/register')) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

export default API;