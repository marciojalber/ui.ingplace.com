import { NavLink, Outlet } from 'react-router'
// import { Menu, House, NotebookTabs } from "lucide-react"
import { House, NotebookTabs } from "lucide-react"
// import * as React from "react"
// import { useIsMobile } from "@/hooks/use-mobile"

type PageMenuItem = {
  icon: LucideIcon;
  path: string;
  pgName: string;
}

export function MainLayout() {
  // const [open, setOpen] = React.useState(false)
  // const isMobile = useIsMobile()
  const routes: PageMenuItem[] = [
    {
      icon: House,
      path: '/',
      pgName: 'Início',
    },
    {
      icon: NotebookTabs,
      path: '/cursos/catalogo',
      pgName: 'Catálogo de Cursos',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="scroll-fade overflow-y-auto p-4">
        <nav>
          {routes.map(r => (
            <div key={r.path}>
              <NavLink
                // onClick={() => setOpen(false)}
                to={r.path}
                className={({isActive}) =>
                  isActive
                    ? 'flex items-center gap-3 py-2 cursor-pointer font-bold text-primary'
                    : 'flex items-center gap-3 py-2 cursor-pointertext-muted-foreground'}
              >
                <r.icon className="h-5 w-5" />
                {r.pgName}
              </NavLink>
            </div>
          ))}
        </nav>
      </div>

      <main className='p-4'>
        <Outlet/>
      </main>
    </div>
  )
}








// "use client"
