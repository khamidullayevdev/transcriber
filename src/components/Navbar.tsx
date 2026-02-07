import logo from "@/assets/logo.svg"
import { Link } from "react-router-dom"
import { Button } from "./ui/button"

const Navbar = () => {
  return (
    <nav className="fixed flex items-center justify-center gap-[50px] w-[90%] top-[20px] left-[50%] translate-x-[-50%] z-[999]">

        <div className="flex items-center gap-[15px]">
            <Link to={'/'} className="text-[1rem] font-medium ">
                Playground
            </Link>
            <Link to={'/'} className="text-[1rem] font-medium ">
                FAQ
            </Link>
        </div>

        <Link to={'/'} className="flex items-center gap-[12px]">
            <div className="w-[24px]">
                <img className="w-full h-auto object-cover object-center" src={logo} alt="" />
            </div>
            <span className="text-2xl font-semibold">Transcriber</span>
        </Link>

        <div className="flex items-center gap-[15px]">
            <Link to={'/'} className="text-[1rem] font-medium ">
                Pricing
            </Link>

            <Link to={'/signin'}>
                <Button variant="outline">Get Started</Button>
            </Link>

            <Link to={'/profile'} className="w-[40px] h-[40px] rounded-full overflow-hidden border border-black/80 relative">
                <p className="text-[1.25rem] leading-[100%] tracking-[0%] font-medium text-black text-center absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 lowercase mt-[-2px]">a</p>
            </Link>
        </div>
    </nav>
  )
}

export default Navbar