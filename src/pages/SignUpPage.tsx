import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import logo from "@/assets/logo.svg"
import { supabase } from "@/lib/supabase"

const SignUpPage = () => {
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    const { error: signUpError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: username || undefined },
      },
    })
    setLoading(false)
    if (signUpError) {
      setError(signUpError.message)
      return
    }
    setSuccess(true)
    // Email tasdiqlash yoqilgan boʻlsa, foydalanuvchi sahifada qoladi va xabar koʻradi
    navigate("/signin", { replace: true })
  }

  const handleGoogleSignUp = async () => {
    setError(null)
    setLoading(true)
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
    })
    setLoading(false)
    if (oauthError) {
      setError(oauthError.message)
    }
  }

  return (
    <div className="text-black w-full min-h-[100vh] flex items-center justify-center relative">
      <div className="container !px-0 mx-auto relative z-[10]">
        <div className="scale-[0.9] max-w-[500px] mx-auto rounded-[24px] p-[24px] border border-[#000]/20 bg-[#fff]">
          <div className="w-fit p-[12px] sm:p-[16px] mb-[12px] rounded-[12px] backdrop-blur-xl border border-black/10 relative overflow-hidden">
            <img className="w-[40px] sm:w-[50px]" src={logo} alt="" />
          </div>
          <h1 className="text-[2rem] sm:text-[2.25rem] text-black/90 font-poppins tracking-tight leading-[115%] font-semibold mb-[3px] sm:mb-[6px]">
            Create An Account
          </h1>
          <p className="font-outfit text-black/80 font-medium text-[1rem] mb-[16px]">
            Turn any audio into perfect text in real-time.
          </p>

          {error && (
            <p className="mb-4 p-3 rounded-[12px] bg-red-50 border border-red-200 text-red-700 text-sm font-outfit">
              {error}
            </p>
          )}
          {success && (
            <p className="mb-4 p-3 rounded-[12px] bg-green-50 border border-green-200 text-green-700 text-sm font-outfit">
              Account created. Check your email to confirm (if enabled).
            </p>
          )}

          <div className="space-y-[5px] mb-[24px]">
            <button
              type="button"
              onClick={handleGoogleSignUp}
              disabled={loading}
              className="flex items-center gap-[10px] pl-[18px] py-[6px] pr-[6px] bg-[#fff] border-black/30 border w-full justify-center rounded-[99px] group see-allbutton-wrapper disabled:opacity-60"
            >
              <svg
                className="w-[23px]"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid"
                viewBox="-3 0 262 262"
              >
                <path fill="#4285F4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622 38.755 30.023 2.685.268c24.659-22.774 38.875-56.282 38.875-96.027" />
                <path fill="#34A853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055-34.523 0-63.824-22.773-74.269-54.25l-1.531.13-40.298 31.187-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1" />
                <path fill="#FBBC05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82 0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602l42.356-32.782" />
                <path fill="#EB4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0 79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251" />
              </svg>
              <p className="text-[1.125rem] font-outfit text-black leading-[100%]">
                Continue with Google
              </p>
              <div className="w-[30px] h-[30px] flex items-center justify-center transition-colors duration-150 bg-[#3c7be9] group-hover:bg-black transition-colors duration-300 rounded-full">
                <svg className="group-hover:rotate-[360deg] transition-transform duration-300 text-[#fff] w-[22px]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
          </div>

          <form onSubmit={handleSignUp} className="mb-[24px]">
            <label className="text-black/80 font-outfit text-[0.938rem] font-medium mb-[6px] leading-[100%] block" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="text-[1rem] border border-black/20 rounded-[12px] px-[12px] pb-[11px] pt-[9px] mb-[16px] placeholder:text-black/70 leading-[100%] w-full"
              placeholder="Your Username"
              type="text"
              disabled={loading}
            />
            <label className="text-black/80 font-outfit text-[0.938rem] font-medium mb-[6px] leading-[100%] block" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="text-[1rem] border border-black/20 rounded-[12px] px-[12px] pb-[11px] pt-[9px] mb-[16px] placeholder:text-black/70 leading-[100%] w-full"
              placeholder="transcriber@gmail.com"
              type="email"
              required
              disabled={loading}
            />
            <label className="text-black/80 font-outfit text-[0.938rem] font-medium mb-[6px] leading-[100%] block" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mb-[24px] text-[1rem] border border-black/20 rounded-[12px] px-[12px] pb-[11px] pt-[9px] placeholder:text-black/70 leading-[100%] w-full"
              type="password"
              required
              minLength={6}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full px-[20px] py-[10px] border border-black/20 bg-black rounded-[12px] mb-[12px] disabled:opacity-60"
            >
              <p className="text-white/90 font-outfit text-[1.125rem] font-medium">
                {loading ? "Loading…" : "Sign Up"}
              </p>
            </button>
          </form>

          <p className="text-[black]/90 text-[0.875rem] font-poppins mb-[4px]">
            Already have an account? <Link className="underline" to="/signin">Sign In</Link>
          </p>
          <p className="text-[black]/70 text-[0.813rem] font-poppins text-right">
            By continuing, you agree to our <Link className="underline" to="/">Terms</Link> and{" "}
            <Link className="underline" to="/">Privacy Policy.</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignUpPage
