import { createBrowserRouter } from 'react-router'

import { MainLayout } from '@/components/layouts/MainLayout'
import Home from '@/pages/Home'
import CoursesCatalog from '@/pages/Courses/CoursesCatalog'
import GcQueroParticipar from '@/pages/Gc/QueroParticipar'
import PageNotFound from '@/pages/PageNotFound'

export const router = createBrowserRouter([
  {
    path : '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'cursos/catalogo',
        Component: CoursesCatalog,
      },
      {
        path: 'gc/quero-participar',
        Component: GcQueroParticipar,
      },
      {
        path: '*',
        Component: PageNotFound,
      },
    ],
  },
])