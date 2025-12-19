import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import { Link } from "react-router"


export const Blog = () => {
    const posts = [
        {
            title: "Cómo optimizar el rendimiento en React",
            description:
                "Aprende las mejores técnicas para mejorar la velocidad de tus aplicaciones React usando memo, useMemo y useCallback.",
            image: "/react-performance-optimization-code.jpg",
            date: "10 Dic 2025",
            readTime: "5 min",
            category: "React",
            slug: "/blog/optimizacion-rendimiento-react",
        },
        {
            title: "Introducción a Server Components en Next.js",
            description:
                "Descubre cómo los Server Components están revolucionando la forma en que construimos aplicaciones web modernas.",
            image: "/nextjs-server-components.jpg",
            date: "5 Dic 2025",
            readTime: "8 min",
            category: "Next.js",
            slug: "/blog/nextjs-server-components",
        },
        {
            title: "Patrones de diseño en Node.js",
            description:
                "Una guía práctica sobre los patrones de diseño más útiles para construir aplicaciones backend escalables.",
            image: "/nodejs-design-patterns-backend.jpg",
            date: "28 Nov 2025",
            readTime: "10 min",
            category: "Node.js",
            slug: "/blog/patrones-nodejs",
        },
    ]

    return (
        <section id="blog" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Blog</h2>
                    <p className="text-lg text-muted-foreground text-pretty">
                        Artículos sobre desarrollo web, mejores prácticas y las últimas tecnologías
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {posts.map((post, index) => (
                        <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow group">
                            <div className="aspect-video overflow-hidden">
                                <img
                                    src={post.image || "/placeholder.svg"}
                                    alt={post.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="h-4 w-4" />
                                        {post.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="h-4 w-4" />
                                        {post.readTime}
                                    </span>
                                </div>
                                <Badge variant="secondary" className="w-fit mb-2">
                                    {post.category}
                                </Badge>
                                <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                                    {post.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="mb-4 line-clamp-2">{post.description}</CardDescription>
                                <Button variant="ghost" className="p-0 h-auto text-primary hover:text-primary/80 group/btn" asChild>
                                    <Link to={post.slug}>
                                        Leer más
                                        <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Button variant="outline" size="lg" asChild>
                        <Link to="/blog">
                            Ver todos los artículos
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}