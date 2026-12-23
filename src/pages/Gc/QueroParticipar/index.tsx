import React from 'react'

import {
  Card, CardHeader, CardContent,
  TextField, Select,
  type SelectChangeEvent,
  MenuItem, Grid,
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
  civicState: CivicState | '';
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
    civicState: '',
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

  return (
    <>
      <Card>
        <CardHeader title="Quero participar de um GC"></CardHeader>
        <CardContent>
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
                <FormControl component="fieldset">
                  <FormLabel component='legend'>Sexo</FormLabel>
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
                <Select
                  value={gcData.civicState}
                  label="Estado civil"
                  onChange={(e) => setGcData(prev => ({
                    ...prev,
                    civicState: e.target.value as CivicState,
                  }))}
                  displayEmpty
                  fullWidth
                >
                  <MenuItem value="">-- Selecione --</MenuItem>
                  {Object.entries(civicLabels).map(([k, v]) => (
                    <MenuItem value={k}>{v}</MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid size={{ xs: 12, sm: 6}}>
                <TextField
                  label="Data de nascimento"
                  type="date"
                  value={gcData.birthday}
                  onChange={setBirthday}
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
              <Grid size={{ xs: 12}}>
                <TextField
                  value={gcData.address}
                  label="Endereço"
                  fullWidth
                  autoFocus
                ></TextField>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </>
  )
}
