import { NavLink, Outlet, useLocation } from 'react-router'

export function MainLayout() {
  const routes = [
    {
      path: '/',
      pgName: 'Início',
    },
    {
      path: '/cursos/catalogo',
      pgName: 'Catálogo de Cursos',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className='flex gap-4 p-4'>
        {routes.map(r => (
          <NavLink
            to={r.path}
            className={({isActive}) => isActive ? 'font-bold text-primary' : 'text-muted-foreground'}
          >{r.pgName}</NavLink>
        ))}
      </nav>

      <main className='p-4'>
        <Outlet/>
      </main>
    </div>
  )
}
