"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Shield,
  AlertCircle,
  CheckCircle,
  Loader2,
  Sparkles,
  Star,
} from "lucide-react"

const BG_IMAGE =
  "https://plus.unsplash.com/premium_photo-1771875978314-42ace1d0eaee?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

const LoginForm = ({ onLoginSuccess }) => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    })
    setError("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("https://businesshub-captains-it-api.vercel.app/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem("token", data.token)

        try {
          const tokenPayload = JSON.parse(atob(data.token.split(".")[1]))
          const userResponse = await fetch(
            `https://businesshub-captains-it-api.vercel.app/api/users/users/${tokenPayload.id}`,
            {
              headers: {
                Authorization: `Bearer ${data.token}`,
              },
            }
          )

          if (userResponse.ok) {
            const userData = await userResponse.json()
            localStorage.setItem(
              "user",
              JSON.stringify({
                id: userData._id,
                username: userData.username,
                email: userData.email,
                role: userData.role,
                isActive: userData.isActive,
                status: userData.status,
              })
            )
          }
        } catch (tokenError) {
          console.error("Error fetching user data:", tokenError)
          localStorage.setItem(
            "user",
            JSON.stringify({
              email: formData.email,
              lastLogin: data.lastLogin,
              status: data.status,
            })
          )
        }

        setSuccess("Login successful! Redirecting to admin...")

        setTimeout(() => {
          if (onLoginSuccess) {
            onLoginSuccess(data.user, data.token)
          }
          navigate("/admin")
        }, 1500)
      } else {
        setError(data.message || "Login failed. Please try again.")
      }
    } catch (error) {
      setError("Network error. Please check your connection.")
    } finally {
      setLoading(false)
    }
  }

  const FloatingElements = () => (
    <>
      <motion.div
        className="absolute left-10 top-10 h-24 w-24 rounded-full bg-gradient-to-r from-violet-500/15 to-fuchsia-500/15 blur-2xl"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 7,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute right-12 top-24 h-20 w-20 rounded-full bg-gradient-to-r from-blue-500/15 to-indigo-500/15 blur-2xl"
        animate={{
          y: [0, 18, 0],
          x: [0, -10, 0],
          scale: [1, 0.92, 1],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-12 left-16"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        <Sparkles className="h-6 w-6 text-white/25" />
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-20"
        animate={{
          rotate: [360, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <Star className="h-5 w-5 text-violet-200/25" />
      </motion.div>
    </>
  )

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
      <div className="absolute inset-0">
        <img src={BG_IMAGE} alt="Login background" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(8,15,35,0.82)_0%,rgba(18,25,50,0.70)_40%,rgba(22,16,44,0.78)_100%)]" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="absolute inset-0">
        <FloatingElements />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-md overflow-hidden rounded-[30px] border border-white/20 bg-white/10 shadow-[0_20px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/12 via-white/[0.07] to-white/[0.03]" />

        <div className="relative p-8 sm:p-9">
          <div className="mb-8 text-center">
            <motion.div
              className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-r from-violet-500 to-indigo-600 shadow-lg"
              whileHover={{ scale: 1.05, rotate: 4 }}
              transition={{ duration: 0.3 }}
            >
              <Shield className="h-8 w-8 text-white" />
            </motion.div>

            <div className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md">
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90">
                Secure Login
              </span>
            </div>

            <h1 className="mt-5 text-2xl font-bold text-white sm:text-[1.9rem]">Welcome Back</h1>
            <p className="mt-2 text-sm text-white/70">Sign in to your account</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 flex items-center space-x-2 rounded-2xl border border-red-400/25 bg-red-500/10 p-3 backdrop-blur-md"
            >
              <AlertCircle className="h-4 w-4 flex-shrink-0 text-red-300" />
              <span className="text-xs text-red-100">{error}</span>
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 flex items-center space-x-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-3 backdrop-blur-md"
            >
              <CheckCircle className="h-4 w-4 flex-shrink-0 text-emerald-300" />
              <span className="text-xs text-emerald-100">{success}</span>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full rounded-2xl border border-white/15 bg-white/10 py-3 pl-10 pr-4 text-sm text-white outline-none backdrop-blur-md transition-all duration-300 placeholder:text-white/35 focus:border-violet-300/60 focus:bg-white/12 focus:ring-2 focus:ring-violet-400/20 disabled:opacity-50"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full rounded-2xl border border-white/15 bg-white/10 py-3 pl-10 pr-10 text-sm text-white outline-none backdrop-blur-md transition-all duration-300 placeholder:text-white/35 focus:border-violet-300/60 focus:bg-white/12 focus:ring-2 focus:ring-violet-400/20 disabled:opacity-50"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/45 transition-colors hover:text-white/80"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  disabled={loading}
                  className="h-3.5 w-3.5 rounded border-white/30 bg-white/10 text-violet-500 focus:ring-violet-400"
                />
                <span className="ml-2 text-xs text-white/80">Remember me</span>
              </label>

              <button type="button" className="text-xs font-semibold text-violet-200 transition-colors hover:text-white">
                Forgot password?
              </button>
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center space-x-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(99,102,241,0.35)] transition-all duration-300 hover:from-violet-500 hover:to-indigo-500 hover:shadow-[0_16px_34px_rgba(99,102,241,0.40)] disabled:cursor-not-allowed disabled:opacity-50"
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.98 }}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </motion.button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-white/70">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="font-semibold text-violet-200 transition-colors hover:text-white"
              >
                Create account
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default LoginForm