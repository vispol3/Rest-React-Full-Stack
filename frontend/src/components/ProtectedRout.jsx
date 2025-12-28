//a wrapper for protected route
//the idea is if we wrap something in protected route then we need
//to have an authorization token before we'll be able to access this route

import { Navigate } from "react-router-dom"
import { jwtDecode } from "jwt-decode"
import api from "../api"
import { REFRESH_TOKEN, ACCESS_TOKEN } from "../constants"
import { useState, useEffect } from "react"

function ProtectedRoot({ children }) {
    //need to check if we r authorized before we allow aomeone to access this route
    const [isAuthorized, setIsAuthorized] = useState(null);

    useEffect(() => {
        auth().catch(()=>setIsAuthorized(false))
    }, [])

    //this func checks do we need to refresh token
    const refreshToken = async () => {
        const refreshToken = localStorage.getItem(REFRESH_TOKEN);
        try {
            //sending a request to the backend with refresh token to get a new access token
            const res = await api.post("/api/token/refresh/", {
                refresh: refreshToken
            })
            if (res.status === 200) {
                localStorage.setItem(ACCESS_TOKEN, res.data.access)
                setIsAuthorized(true)
            } else {
                setIsAuthorized(false)
            }
        } catch (error) {
            console.log(error)
            setIsAuthorized(false);
        }
    }
    //this func first look at access token, if we have one check if it`s expired or not
    //if its expired - refresh it
    const auth = async () => {
        const token = localStorage.getItem(ACCESS_TOKEN)
        if (!token) {
            setIsAuthorized(false)
            return
        }
        //if we have token, we can get what the expiration date is
        const decoded = jwtDecode(token);
        const token_expiration = decoded.exp;
        //get current date in seconds (not miliseconds)
        const now = Date.now() / 1000;

        if (token_expiration < now) {
            await refreshToken()
        } else {
            setIsAuthorized(true)
        }
    }
    if (isAuthorized === null) {
        return <div>Loading...</div>
    }
    //otherwise - redirect  and tell that they need to log in
    return isAuthorized ? children : <Navigate to="/login" />
}

export default ProtectedRoot;