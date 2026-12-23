import React from 'react'
import { NavLink, Outlet } from 'react-router'
import { Menu, HomeRounded, ViewListRounded, Diversity3Rounded } from "@mui/icons-material"
import {
  Box, Button, Drawer,
  List, ListItemButton, ListItemIcon,
}
  from "@mui/material"

type PageMenuItem = {
  icon: React.ElementType;
  path: string;
  pgName: string;
}

export function MainLayout() {
  const [menuNav, setMenuNav] = React.useState<boolean>(false)
  const routes: PageMenuItem[] = [
    {
      icon: HomeRounded,
      path: '/',
      pgName: 'Início',
    },
    {
      icon: ViewListRounded,
      path: '/cursos/catalogo',
      pgName: 'Catálogo de Cursos',
    },
    {
      icon: Diversity3Rounded,
      path: '/gc/quero-participar',
      pgName: 'Quero participar de um GC',
    },
  ]
  
  return (
    <div className="min-h-screen bg-gray-100">
      <Button
        className="ml-3 mt-3"
        onClick={() => setMenuNav(true)}>
        <Menu className="mr-2" />
        Menu
      </Button>
      <Drawer
        anchor="left"
        open={menuNav}
        onClose={() => setMenuNav(false)}
      >
        <Box sx={{with: 240}}>
          <List>
            {routes.map(r => (
              <ListItemButton
                key={r.path}
                component={NavLink}
                onClick={() => setMenuNav(false)}
                to={r.path}
                sx={{'&.active':{
                  fontWeight: 'bold',
                  backgroundColor: 'action.selected',
                }}}
              >
                <ListItemIcon>
                  <r.icon />
                </ListItemIcon>
                {r.pgName}
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>

      <main className='p-4'>
        <Outlet/>
      </main>
    </div>
  )
}
