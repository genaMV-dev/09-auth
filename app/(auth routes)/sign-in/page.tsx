"use client"

import { login } from "@/lib/api/clientApi"
import css from "./SignInPage.module.css"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useAuth } from "@/lib/store/authStore"

const SignInPage = () => {
  const route = useRouter()
  const setAuth = useAuth((store) => store.setUser)
  const [errorMessage, setErrorMessage] = useState<string>("")

  const handleLogin = async (formData: FormData) => {
    try {
      const email = formData.get("email") as string
      const password = formData.get("password") as string
      const userObj = {
        email: email,
        password: password,
      }
      const user = await login(userObj)
      if (user) {
        setAuth(user)
        route.push("/profile")
      }
    } catch  {
      const message = "Невірний логін або пароль"
      setErrorMessage(message)
    }
  }

  return (
    <main className={css.mainContent}>
      <form action={handleLogin} className={css.form}>
        <h1 className={css.formTitle}>Sign in</h1>

        <div className={css.formGroup}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            className={css.input}
            required
          />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            className={css.input}
            required
          />
        </div>

        <div className={css.actions}>
          <button type="submit" className={css.submitButton}>
            Log in
          </button>
        </div>

        <p className={css.error}>{errorMessage}</p>
      </form>
    </main>
  )
}

export default SignInPage
