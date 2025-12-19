import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send } from "lucide-react"


export const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Aquí iría la lógica para enviar el formulario
        console.log("Form submitted:", formData)
        alert("¡Mensaje enviado! Te contactaré pronto.")
        setFormData({ name: "", email: "", message: "" })
    }

    return (
        <section id="contact" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">Contáctame</h2>
                    <p className="text-lg text-muted-foreground text-pretty">
                        {"¿Tienes un proyecto en mente? Me encantaría escuchar sobre él"}
                    </p>
                </div>

                <div className="max-w-2xl mx-auto">
                    <Card>
                        <CardHeader>
                            <CardTitle>Envíame un mensaje</CardTitle>
                            <CardDescription>{"Completa el formulario y te responderé lo antes posible"}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nombre</Label>
                                    <Input
                                        id="name"
                                        placeholder="Tu nombre"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="tu@email.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="message">Mensaje</Label>
                                    <Textarea
                                        id="message"
                                        placeholder="Cuéntame sobre tu proyecto..."
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                    />
                                </div>
                                <Button type="submit" className="w-full">
                                    <Send className="h-4 w-4 mr-2" />
                                    Enviar Mensaje
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-16 text-center text-sm text-muted-foreground">
                    <p>{"© 2025 Desarrollador Full Stack. Todos los derechos reservados."}</p>
                </div>
            </div>
        </section>
    )
}