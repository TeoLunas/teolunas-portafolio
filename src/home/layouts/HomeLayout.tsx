import { Outlet } from "react-router"
import { CustomNavigation } from "../components/CustomNavigation"
import { Main } from "../components/Main"
import { About } from "../components/About"
import { Skills } from "../components/Skills"
import { Projects } from "../components/Projects"
import { Experiences } from "../components/Experiences"
import { Contact } from "../components/Contact"
import { Blog } from "../components/Blog"


export const HomeLayout = () => {
    return (
        <div className="min-h-screen">
            <CustomNavigation />

            <main className="scroll-smooth ">
                <Main />
                <About />
                <Skills />
                <Projects />
                <Blog />
                <Experiences />
                <Contact />
            </main>

        </div>
    )
}