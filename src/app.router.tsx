import { createBrowserRouter } from "react-router";
import { HomePage } from "./home/pages/HomePage";
import { HomeLayout } from "./home/layouts/HomeLayout";
import { BlogExample } from "./blog/pages/BlogExample";

// Usar el BASE_URL de Vite que se configura en vite.config.ts
// En desarrollo será '/' y en producción será '/teolunas-portafolio/' para gh-pages
const basename = import.meta.env.BASE_URL;

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
    ]
  },
  {
    // otras paginas y rutas
    path: '/blog',
    element: <BlogExample />
  }
], {
  basename: basename
})

/*
{
  path: '/',
  element: <ComponenteQueContieneElLayout />,
  children: [
    {
      index: true, // es la pagina principal
      element: <HomePage />, // es la pagina que se muestra en la ruta
    },
    {
      path: 'ruta-de-la-pagina',
      element: <PaginaQueSeMuestraEnLaRuta />,
    }
  ]
}
*/