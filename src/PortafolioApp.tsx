import { RouterProvider } from "react-router"
import { appRouter } from "./app.router"

export const PortafolioApp = () => {
    return (
        <RouterProvider router={appRouter} />
    )
}