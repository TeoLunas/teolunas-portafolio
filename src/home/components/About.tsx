import { Card } from "@/components/ui/card"
import { Code2, Rocket, Users } from "lucide-react"


export const About = () => {

    const highlights = [
        {
            icon: Code2,
            title: "Código Limpio",
            description: "Escribo código mantenible y escalable siguiendo las mejores prácticas.",
        },
        {
            icon: Rocket,
            title: "Entrega Rápida",
            description: "Desarrollo ágil con enfoque en resultados y plazos cumplidos.",
        },
        {
            icon: Users,
            title: "Trabajo en Equipo",
            description: "Colaboración efectiva con diseñadores, desarrolladores y stakeholders.",
        },
    ]


    return (
        <section id="about" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Sobre Mí</h2>
                    <p className="text-lg text-muted-foreground text-pretty">
                        {
                            "Soy un desarrollador full stack con más de 3 años de experiencia creando aplicaciones web modernas. Me especializo en tecnologías JavaScript/TypeScript, con un fuerte enfoque en React, Next.js y Node.js. Mi pasión es transformar ideas complejas en soluciones digitales elegantes y funcionales."
                        }
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {highlights.map((highlight, index) => {
                        const Icon = highlight.icon
                        return (
                            <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-lg mb-4">
                                    <Icon className="h-6 w-6" />
                                </div>
                                <h3 className="text-lg font-semibold mb-2">{highlight.title}</h3>
                                <p className="text-muted-foreground text-sm">{highlight.description}</p>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}