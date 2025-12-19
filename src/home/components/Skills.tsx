import { Badge } from "@/components/ui/badge"

export const Skills = () => {

    const skillCategories = [
        {
            category: "Frontend",
            skills: [
                { name: "React", icon: "⚛️" },
                { name: "Next.js", icon: "▲" },
                { name: "TypeScript", icon: "TS" },
                { name: "Tailwind CSS", icon: "🎨" },
                { name: "Redux", icon: "🔄" },
                { name: "Vue.js", icon: "V" },
            ],
        },
        {
            category: "Backend",
            skills: [
                { name: "Node.js", icon: "🟢" },
                { name: "Express", icon: "⚡" },
                { name: "NestJS", icon: "🪺" },
                { name: "C#", icon: "C#" },
                { name: ".NET", icon: "🔷" },
                { name: "PostgreSQL", icon: "🐘" },
                { name: "MongoDB", icon: "🍃" },
            ],
        },
        {
            category: "DevOps & Tools",
            skills: [
                { name: "Git", icon: "📦" },
                { name: "Docker", icon: "🐳" },
                { name: "AWS", icon: "☁️" },
                { name: "Azure", icon: "☁️" },
                { name: "CI/CD", icon: "🔧" },
                { name: "Linux", icon: "🐧" },
            ],
        },
        {
            category: "Otros",
            skills: [
                { name: "REST APIs", icon: "🔌" },
                { name: "GraphQL", icon: "◈" },
                { name: "Testing", icon: "✓" },
                { name: "Agile", icon: "🚀" },
                { name: "Figma", icon: "🎯" },
                { name: "Responsive Design", icon: "📱" },
            ],
        },
    ]

    return (
        <section id="skills" className="py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Habilidades Técnicas</h2>
                    <p className="text-lg text-muted-foreground text-pretty">
                        {"Tecnologías y herramientas con las que trabajo regularmente"}
                    </p>
                </div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {skillCategories.map((category, index) => (
                        <div key={index}>
                            <h3 className="text-xl font-semibold mb-4 text-primary">{category.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, skillIndex) => (
                                    <Badge key={skillIndex} variant="secondary" className="px-4 py-2 text-sm flex items-center gap-2">
                                        <span className="text-base">{skill.icon}</span>
                                        <span>{skill.name}</span>
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}