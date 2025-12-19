import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

export const Main = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center pt-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-block mb-4 px-4 py-1.5 bg-secondary text-secondary-foreground rounded-full text-sm font-medium">
                        Desarrollador Full Stack
                    </div>

                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
                        {"Construyendo experiencias web excepcionales"}
                    </h1>

                    <p className="text-xl sm:text-2xl text-muted-foreground mb-8 text-pretty">
                        {
                            "Desarrollo aplicaciones web modernas con React, Next.js, Node.js y bases de datos. Apasionado por crear código limpio y escalable."
                        }
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
                        <Button size="lg" asChild>
                            <a href="#projects">Ver Proyectos</a>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                            <a href="#contact">Contactar</a>
                        </Button>
                    </div>

                    <div className="flex items-center justify-center gap-4">
                        <Button variant="ghost" size="icon" asChild>
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                                <Github className="h-5 w-5" />
                            </a>
                        </Button>
                        <Button variant="ghost" size="icon" asChild>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </Button>
                        <Button variant="ghost" size="icon" asChild>
                            <a href="mailto:tu@email.com">
                                <Mail className="h-5 w-5" />
                            </a>
                        </Button>
                    </div>

                    <div className="mt-20 animate-bounce">
                        <ArrowDown className="h-6 w-6 mx-auto text-muted-foreground" />
                    </div>
                </div>
            </div>
        </section>
    )
}