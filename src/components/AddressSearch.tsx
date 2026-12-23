import { useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuList,
  MenuItem,
} from "@mui/material";

export type AddressResult = {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
};

interface AddressSearchProps {
  callback: (result: AddressResult) => void;
}

export function AddressSearch({callback}: AddressSearchProps) {
  const [address, setAddress] = useState("");
  const [results, setResults] = useState<AddressResult[]>([]);

  async function handleSearch() {
    if (!address.trim()) return;

     try {
      const data = await searchAddress(address);
      setResults(data);
    } catch (error) {
      console.log('3')
      console.error(error);
    }
  }

  function handleSelect(result: AddressResult) {
    callback(result)
    setResults([])
  }
  
  return (
    <Box display="flex" gap={1}>
      <TextField
        fullWidth
        label="Pesquisar endereço"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
      />

      <Button
        variant="contained"
        onClick={handleSearch}
      >Pesquisar</Button>

      {/* Search results */}
      <MenuList>
        {results.map((result) => (
          <MenuItem
            key={result.place_id}
            onClick={() => handleSelect(result)}
          >
            {result.display_name}
          </MenuItem>
        ))}
      </MenuList>
    </Box>
  );
}

async function searchAddress(address: string) {
  const params = new URLSearchParams({
    q: address,
    format: "jsonv2",
    limit: "5",
    countrycodes: "br",
  });

  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?${params}`
  );

  if (!response.ok) {
    throw new Error("Erro ao pesquisar endereço");
  }

  return (await response.json()) as AddressResult[];
}
