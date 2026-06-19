"use client"

import Image from "next/image"
import css from "./EditProfilePage.module.css"
import { useAuth } from "@/lib/store/authStore"
import { useRouter } from "next/navigation"
import { updateMe } from "@/lib/api/clientApi"
import { useState } from "react"

const EditProfilePage = () => {
  const { setUser, user } = useAuth()
  const route = useRouter()
  const [errorMessage, setErrorMessage] = useState("")
  const avatarSrc =
    user?.avatar ?? "https://ac.goit.global/fullstack/react/default-avatar.jpg"

  const handleSubmit = async (formData: FormData) => {
    if (!user) return

    const username = formData.get("username")?.toString().trim() ?? ""
    if (!username) return

    try {
      const updatedUser = await updateMe({ username })
      setUser(updatedUser)
    } catch {
      setErrorMessage("Failed to update profile")
      return
    }

    route.replace("/profile")
  }

  const handleCancel = () => {
    route.back()
  }

  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <h1 className={css.formTitle}>Edit Profile</h1>

        <Image
          src={avatarSrc}
          alt="User Avatar"
          width={120}
          height={120}
          className={css.avatar}
        />

        <form action={handleSubmit} className={css.profileInfo}>
          <div className={css.usernameWrapper}>
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              name="username"
              type="text"
              defaultValue={user?.username ?? ""}
              className={css.input}
            />
          </div>

          <p>Email: {user?.email}</p>
          {errorMessage && <p>{errorMessage}</p>}

          <div className={css.actions}>
            <button type="submit" className={css.saveButton}>
              Save
            </button>
            <button onClick={handleCancel} type="button" className={css.cancelButton}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}

export default EditProfilePage
