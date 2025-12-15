import { lazy } from 'react'
import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from 'react-router-dom'
import BaseLayout from './pages/BaseLayout'

const FileDownload = lazy(() => import("./pages/FileDownload/FileDownload"))

const routes: RouteObject[] = [
  { path: "/", element: <Navigate to="/pages/file-download" /> },
  {
    path: "pages",
    element: <BaseLayout />,
    children: [
      { path: "file-download", element: <FileDownload /> }
    ]
  }
]

const router = createBrowserRouter(routes)

export default function App() {
  return <RouterProvider router={router} />
}
