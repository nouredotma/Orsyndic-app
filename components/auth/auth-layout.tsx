"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"

import { isAuthenticated } from "@/lib/auth"

interface AuthLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
}

export function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    // Check if user is already authenticated
    if (isAuthenticated()) {
      const userData = JSON.parse(localStorage.getItem("user") || "{}")

      // Only redirect if we're not already trying to register
      if (pathname !== "/register") {
        // Redirect based on role
        if (userData.role === "Admin") {
          router.push("/dashboard")
        } else if (userData.role === "Editor") {
          router.push("/dashboard/editor")
        } else if (userData.role === "Viewer") {
          router.push("/dashboard/viewer")
        }
      }
    }

    // Trigger animation after component mounts
    const timer = setTimeout(() => {
      setAnimate(true)
    }, 100) // Small delay to ensure DOM is ready

    return () => clearTimeout(timer)
  }, [router, pathname])

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* Left Column - Background Image with Overlay */}
      <div
        className={`relative hidden transform transition-transform duration-500 ease-out md:flex md:w-1/2 ${
          animate ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1732194516739-9325055c35de?q=80&w=897&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
          }}
        ></div>

        {/* Gradient Overlay (bottom to top) */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/40 to-black/20"></div>

        {/* Content - Centered in the left column */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="max-w-md text-center px-6">
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl font-goodly">Orsyndic</h1>
            <p className="mt-4 text-lg text-white/80">Gestion de Syndic Simplifiée</p>
          </div>
        </div>

        {/* Logo and "by Noureddine" text at bottom left */}
        <div className="absolute bottom-6 left-6 z-10 flex items-center">
          <span className="text-sm font-medium text-white">by Noureddine</span>
        </div>
      </div>

      {/* Right Column - Form */}
      <div
        className={`flex flex-1 flex-col items-center justify-center p-6 transform transition-transform duration-500 ease-out md:w-1/2 overflow-y-auto ${
          animate ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="w-full max-w-md space-y-6 py-4">
          <div className="space-y-1 text-center">
            <h2 className="text-3xl font-bold">{title}</h2>
            <p className="text-neutral-500">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
