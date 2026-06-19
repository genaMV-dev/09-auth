"use client"

import { checkSession, getMe } from "@/lib/api/clientApi"
import { useAuth } from "@/lib/store/authStore"
import { useEffect } from "react"

interface Props{
  children: React.ReactNode
}

const AuthProvider = ({children}: Props) => {
  const setAuth = useAuth((store) => store.setUser)
  const clearAuth = useAuth((store) => store.clearIsAuthenticated)

  useEffect(() => {
    const fetchSession = async () =>{
      try {
        const isAuth = await checkSession()
        if(!isAuth){
          clearAuth()
          return
        }

        const user = await getMe()
        setAuth(user)
      } catch {
        clearAuth()
      }
    }

    fetchSession()
  }, [setAuth, clearAuth])
  

  return children
}

export default AuthProvider
