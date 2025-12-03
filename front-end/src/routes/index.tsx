import { createBrowserRouter, RouterProvider } from "react-router-dom"
import MainMenu from "@/pages/mainMenu"

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainMenu />,
  },
])

export default function AppRoutes() {
  return <RouterProvider router={router} />
}
