import React from 'react'

// Helpers
import { dateFormat } from "@/helpers/datetime";

// Icons
import { Edit, Delete, KeyboardArrowDown, ContentCopy, MoreVert }
from '@mui/icons-material'

// Components
import {
  Button,
  Card, CardHeader, CardContent,
  TableContainer, Table, TableHead, TableBody, TableFooter, TableRow, TableCell,
  Menu, MenuItem, ListItemIcon, Divider,
}
  from '@mui/material'

// Interfaces
interface Course {
  cod: string;
  name: string;
  dtIni: Date | string;
  duration: number;
  linkRoom: string;
  lessons: Lesson[];
}

interface Lesson {
  cod: string,
  name: string,
  dt: Date | string,
  hr: string,
  duration: number,
  desc: string,
  teacher: string,
}

export default function CoursesCatalog() {
  const [courses, setCourse] = React.useState<Course[]>([
    {
      cod: 'react-basic',
      name: 'React básico',
      dtIni: '2027-01-04',
      duration: 5,
      linkRoom: 'https://www.youtube.com/watch?v=WjWE3nU9ckA&list=RDWjWE3nU9ckA&start_radio=1&t=4750s',
      lessons: [
        {
          cod: 'l1',
          name: 'Lesson #1',
          dt: '2027-01-04',
          hr: '20:00',
          duration: 1,
          desc: 'Install and setup',
          teacher: 'Márcio Jalber',
        },
        {
          cod: 'l2',
          name: 'Lesson #2',
          dt: '2027-01-05',
          hr: '20:00',
          duration: 1,
          desc: 'Components',
          teacher: 'Márcio Jalber',
        },
        // dt: '2027-01-06',
        // dt: '2027-01-07',
        // dt: '2027-01-08',
      ],
    },
    {
      cod: 'pg-basic',
      name: 'Postgres básico',
      dtIni: '2027-01-11',
      duration: 5,
      linkRoom: 'https://www.youtube.com/watch?v=RGxinJ9hbt4&list=RDRGxinJ9hbt4&start_radio=1&t=199s',
      lessons: [
        {
          cod: 'l1',
          name: 'Lesson #1',
          dt: '2027-01-11',
          hr: '20:00',
          duration: 1,
          desc: 'Install, setup environment and structure database',
          teacher: 'Márcio Jalber',
        },
        {
          cod: 'l2',
          name: 'Lesson #2',
          dt: '2027-01-12',
          duration: 1,
          hr: '20:00',
          desc: 'Create/change tables and select/insert/update/delete',
          teacher: 'Márcio Jalber',
        },
        // dt: '2027-01-13',
        // dt: '2027-01-14',
        // dt: '2027-01-15',
      ],
    },
  ]);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const CursoMenuOpened = Boolean(anchorEl);
  const openCursoMenu = function(event: React.MouseEvent<HTMLElement>) {
    setAnchorEl(event.currentTarget)
  }
  const closeCursoMenu = function() {
    setAnchorEl(null)
  }

  return (
    <>
      <Card>
        <CardHeader title="Cursos"></CardHeader>
        <CardContent>
          {!courses.length ? (
            <>
              Nenhum curso disponível
            </>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>NOME</TableCell>
                    <TableCell>INÍCIO</TableCell>
                    <TableCell>AULAS</TableCell>
                    <TableCell>DURAÇÃO</TableCell>
                    <TableCell>AÇÕES</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {courses.map(c => (
                    <TableRow className="align-top" key={c.cod}>
                      <TableCell className="p-2">{c.name}</TableCell>
                      <TableCell className="p-2">{dateFormat(c.dtIni)}</TableCell>
                      <TableCell className="p-2">
                        {c.lessons.map(l => (
                          <div className="pt-1 pb-2" key={l.cod}>
                            <div>
                              {dateFormat(l.dt)}
                              , {l.hr}h
                              &nbsp;({l.duration} hora{l.duration > 1 ? 's' : ''})
                              - {l.name}
                            </div>
                            <div>{l.desc}</div>
                          </div>
                        ))}
                      </TableCell>
                      <TableCell className="p-2">
                        {c.duration} hora{c.duration > 1 ? 's' : ''}
                      </TableCell>
                      <TableCell className="p-2">
                        <Button onClick={openCursoMenu}>
                          <MoreVert />
                        </Button>
                        <Menu
                          anchorEl={anchorEl}
                          open={CursoMenuOpened}
                          onClose={closeCursoMenu}
                          transitionDuration={100}
          transformOrigin={{ horizontal: 'center', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'center', vertical: 'top' }}
                        >
                          <MenuItem>
                            <ListItemIcon>
                              <Edit color="primary" />
                            </ListItemIcon>
                            Editar
                          </MenuItem>
                          <MenuItem>
                            <ListItemIcon>
                              <ContentCopy color="primary" />
                            </ListItemIcon>
                            Duplicar
                          </MenuItem>
                          <Divider />
                          <MenuItem>
                            <ListItemIcon>
                              <Delete color="error" />
                            </ListItemIcon>
                            Excluir
                          </MenuItem>
                        </Menu>
                        {/*
                          <DropdownMenu>
                            <DropdownMenuTrigger render={<Button variant="outline" />}>
                              Ações
                              <ChevronDown />
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Pencil/>
                                Editar
                              </DropdownMenuItem>

                              <DropdownMenuItem>
                                <Copy/>
                                Duplicar
                              </DropdownMenuItem>

                              <DropdownMenuItem>
                                <Trash/>
                                Excluir
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        */}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={5} className="border-t p-2">Total - {courses.length}</TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </TableContainer>
          )}

        </CardContent>
      </Card>
    </>
  )
}

function deleteCourse(cod: string, setCourse: React.Dispatch<React.SetStateAction<Course[]>>) {
  console.log(1)
  setCourse(prev => prev.filter(c => c.cod != cod))
  console.log(2)
}
