import { Routes, Route } from "react-router-dom"
import LandingPage from "@/pages/LandingPage"
import Navbar from "@/components/Navbar"
import SignInPage from "@/pages/SignInPage"
import SignUpPage from "@/pages/SignUpPage"

const AppRoutes = () => {
    return (
        <div className="flex flex-col min-h-[100vh]">
            <Navbar />
            
            <main className="grow">
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/signin" element={<SignInPage />} />
                    <Route path="/signup" element={<SignUpPage />} />
                </Routes>
            </main>
        </div>
    )
}


export default AppRoutes