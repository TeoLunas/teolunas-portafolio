import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Calendar } from "lucide-react"

export const Experiences = () => {
    const experiences = [
        {
            company: "Tech Innovations Inc.",
            position: "Senior Full Stack Developer",
            period: "2022 - Presente",
            description:
                "Lideré el desarrollo de aplicaciones web escalables y arquitecturas de microservicios. Mentoricé a desarrolladores junior y optimicé el rendimiento del sistema.",
            achievements: [
                "Reduje el tiempo de carga en un 60%",
                "Implementé CI/CD reduciendo bugs en 40%",
                "Lideré equipo de 5 desarrolladores",
            ],
        },
        {
            company: "Digital Solutions Co.",
            position: "Full Stack Developer",
            period: "2020 - 2022",
            description:
                "Desarrollé features full-stack para aplicaciones SaaS, colaborando con equipos multidisciplinarios para entregar soluciones de alta calidad.",
            achievements: [
                "Desarrollé 20+ features principales",
                "Mejoré la experiencia de usuario",
                "Integré múltiples APIs de terceros",
            ],
        },
        {
            company: "Startup Labs",
            position: "Junior Developer",
            period: "2019 - 2020",
            description:
                "Comencé mi carrera desarrollando componentes frontend y APIs backend en un entorno de startup dinámico.",
            achievements: ["Aprendí stack MERN", "Contribuí a 3 proyectos principales", "Participé en code reviews"],
        },
    ]

    return (
        <section id="experience" className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Experiencia Profesional</h2>
                    <p className="text-lg text-muted-foreground text-pretty">{"Mi trayectoria en el desarrollo de software"}</p>
                </div>

                <div className="max-w-4xl mx-auto space-y-6">
                    {experiences.map((exp, index) => (
                        <Card key={index} className="hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                                    <CardTitle className="text-xl">{exp.position}</CardTitle>
                                    <Badge variant="secondary" className="w-fit">
                                        <Calendar className="h-3 w-3 mr-1" />
                                        {exp.period}
                                    </Badge>
                                </div>
                                <CardDescription className="flex items-center gap-2 text-base">
                                    <Briefcase className="h-4 w-4" />
                                    {exp.company}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground mb-4">{exp.description}</p>
                                <ul className="space-y-2">
                                    {exp.achievements.map((achievement, achIndex) => (
                                        <li key={achIndex} className="flex items-start gap-2 text-sm">
                                            <span className="text-accent mt-1">{"✓"}</span>
                                            <span>{achievement}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}