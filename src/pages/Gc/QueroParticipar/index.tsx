import {MapView, type MapConfig} from "@/components/MapView";
import {AddressSearch, type AddressResult} from "@/components/AddressSearch";
import React from 'react'

import {
  Card, CardHeader, CardContent,
  TextField, Button,
  Grid,
  FormControl, RadioGroup, Radio, FormLabel, FormControlLabel,
} from '@mui/material'

type CivicState =
  | "single"
  | "married"
  | "stableUnion"
  | "divorcied"
  | "windower";

type Sex = 'M' | 'F';

interface GcData {
  name: string;
  civicState: CivicState | null;
  sex: Sex | '';
  birthday: string;
  email: string;
  phone: string;
  address: string;
}

export default function QueroParticipar() {
  const civicLabels: Record<CivicState, string> = {
    single: 'Solteiro(a)',
    married: 'Casado(a)',
    stableUnion: 'União estável',
    divorcied: 'Divorciado(a)',
    windower: 'Viúvo(a)',
  };
  const [gcData, setGcData] = React.useState<GcData>({
    name: '',
    civicState: null,
    sex: '',
    birthday: '',
    email: '',
    phone: '',
    address: '',
  });

  function setBirthday(event: React.ChangeEvent<HTMLInputElement>) {
    setGcData({...gcData, birthday: event.target.value})
  }

  function handleSubmit() {

  }

  const [mapConfig, setMapConfig] = React.useState<MapConfig>({
    position: [-12.9988, -38.5194],
    zoom: 13,
  });

  return (
    <>
      <Card>
        <CardHeader title="Quero participar de um GC"></CardHeader>
        <CardContent>
          <p>Preencha o formulário abaixo e vamos encontrar o GC ideal para você.</p>
          <br/>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6}}>
                <TextField
                  value={gcData.name}
                  label="Nome"
                  fullWidth
                  autoFocus
                ></TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 6}}>
                <FormControl>
                  <FormLabel>Sexo</FormLabel>
                  <RadioGroup row name='input-sex' >
                    <FormControlLabel
                      value='M'
                      label='Masculino'
                      control={<Radio />}
                      ></FormControlLabel>
                    <FormControlLabel
                      value='F'
                      label='Feminino'
                      control={<Radio color='error'/>}
                      ></FormControlLabel>
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 6}}>
                <FormControl>
                  <FormLabel>Sexo</FormLabel>
                  <RadioGroup row name='input-sex' >
                    {Object.entries(civicLabels).map(([k, v]) => (
                      <FormControlLabel
                        key={k}
                        value={k}
                        label={v}
                        control={<Radio />}
                        ></FormControlLabel>
                    ))}
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 6}}>
                <TextField
                  label="Data de nascimento"
                  type="date"
                  value={gcData.birthday}
                  onChange={(event) => setGcData({...gcData, birthday: event.target.value})}
                  slotProps={{
                    inputLabel: { shrink: true },
                  }}
                  fullWidth
                  />
              </Grid>
              <Grid size={{ xs: 12, sm: 6}}>
                <TextField
                  value={gcData.email}
                  label="E-mail"
                  fullWidth
                  autoFocus
                ></TextField>
              </Grid>
              <Grid size={{ xs: 12, sm: 6}}>
                <TextField
                  type='tel'
                  value={gcData.phone}
                  label="Telefone"
                  fullWidth
                  autoFocus
                ></TextField>
              </Grid>
            </Grid>
            <br/>
            {/*
              <TextField
                value={gcData.address}
                label="Endereço"
                fullWidth
                autoFocus
              ></TextField>
            */}
            <AddressSearch
              callback={(res: AddressResult) => {
                console.log(res)
                setMapConfig((prev: MapConfig) => ({
                  ...prev,
                  position: [
                    res.lat,
                    res.lon,
                  ],
                }))
              }}
              />
            <MapView
              config={mapConfig}
              setConfig={setMapConfig}
              />
          </form>
        </CardContent>
      </Card>
    </>
  )
}
