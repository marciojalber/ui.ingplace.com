import { NavLink, Outlet } from 'react-router'
import { Menu, House, NotebookTabs } from "lucide-react"
import { Button } from "@/components/ui/Button"
import * as React from "react"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

type PageMenuItem = {
  icon: LucideIcon;
  path: string;
  pgName: string;
}

export function MainLayout() {
  const [open, setOpen] = React.useState(false)
  const isMobile = useIsMobile()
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
      <Drawer
        open={open}
        onOpenChange={setOpen}
        showSwipeHandle={isMobile}
        swipeDirection={isMobile ? "down" : "left"}
      >
        <DrawerTrigger render={<Button variant="secondary" className="ml-2 mt-2 cursor-pointer">
          <Menu/>
          Menu
        </Button>} />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Navegar</DrawerTitle>
          </DrawerHeader>
          <div className="scroll-fade overflow-y-auto p-4">
            <nav>
              {routes.map(r => (
                <div key={r.path}>
                  <NavLink
                    onClick={() => setOpen(false)}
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
          <DrawerFooter>
            <DrawerClose render={<Button variant="outline">Fechar</Button>} />
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <main className='p-4'>
        <Outlet/>
      </main>
    </div>
  )
}








// "use client"
