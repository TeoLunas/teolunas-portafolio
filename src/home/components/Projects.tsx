import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export const Projects = () => {

    const projects = [
        {
            title: "E-Commerce Platform",
            description:
                "Plataforma completa de comercio electrónico con carrito de compras, pagos y panel de administración.",
            image: "/modern-ecommerce-platform.jpg",
            tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
            github: "https://github.com",
            demo: "https://demo.com",
        },
        {
            title: "Task Management App",
            description: "Aplicación de gestión de tareas con colaboración en tiempo real y notificaciones.",
            image: "/task-management-dashboard.png",
            tags: ["React", "Node.js", "Socket.io", "MongoDB"],
            github: "https://github.com",
            demo: "https://demo.com",
        },
        {
            title: "Analytics Dashboard",
            description: "Dashboard interactivo con visualización de datos y reportes personalizables.",
            image: "/analytics-dashboard-charts.png",
            tags: ["Vue.js", "D3.js", "Express", "Redis"],
            github: "https://github.com",
            demo: "https://demo.com",
        },
    ]


    return (
        <section id="projects" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Proyectos Destacados</h2>
                    <p className="text-lg text-muted-foreground text-pretty">
                        {"Algunos de mis trabajos recientes que muestran mis habilidades"}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {projects.map((project, index) => (
                        <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={project.image || "/placeholder.svg"}
                                    alt={project.title}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <CardHeader>
                                <CardTitle>{project.title}</CardTitle>
                                <CardDescription>{project.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tags.map((tag, tagIndex) => (
                                        <Badge key={tagIndex} variant="outline">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" asChild className="flex-1 bg-transparent">
                                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                                            <Github className="h-4 w-4 mr-2" />
                                            Código
                                        </a>
                                    </Button>
                                    <Button size="sm" asChild className="flex-1">
                                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="h-4 w-4 mr-2" />
                                            Demo
                                        </a>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}