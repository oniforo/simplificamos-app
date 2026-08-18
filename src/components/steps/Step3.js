import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Typography } from '@mui/material';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

export default function Step() {

    const [age, setAge] = React.useState('');

    const handleChange = (event) => {
        setAge(event.target.value);
    };

    return (
        <>
            <div className='grid grid-cols-4 gap-12 p-4 py-12'>
                <div>
                    <TextField id="outlined-basic" label="Receita" variant="standard" required />
                    <FormControlLabel control={<Checkbox />} label="Mercado interno" />
                </div>
                <Box sx={{ minWidth: 120 }}>
                    <FormControl variant='standard' fullWidth>
                        <InputLabel id="demo-simple-select-label">
                            Anexo
                        </InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={age}
                            label="Age"
                            onChange={handleChange}

                        >
                            <MenuItem value={10}>Anexo I</MenuItem>
                            <MenuItem value={10}>Anexo II</MenuItem>
                            <MenuItem value={10}>Anexo III</MenuItem>
                            <MenuItem value={10}>Anexo IV</MenuItem>
                            <MenuItem value={10}>Anexo V</MenuItem>
                        </Select>
                    </FormControl>
                    <FormControlLabel control={<Checkbox />} label="Fator R" />
                </Box>
                <Box sx={{ minWidth: 120 }}>
                    <FormControl variant='standard' fullWidth>
                        <InputLabel id="demo-simple-select-label">
                            Tags
                        </InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={age}
                            label="Age"
                            onChange={handleChange}
                        >
                            <MenuItem value={10}>PIS / Cofins Monofásico</MenuItem>
                            <MenuItem value={10}>Substituição tributária ICMS</MenuItem>
                            <MenuItem value={10}>Isenção de IPI</MenuItem>
                            <MenuItem value={10}>Retenção de ISS</MenuItem>
                            <MenuItem value={10}>Retenção de INSS</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
                <div className='p-4 rounded-xl w-fit h-fit bg-slate-300 text-white'>Adicionar receita</div>

            </div>
        </>
    )
}