import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Typography } from '@mui/material';

export default function Step() {

    const [age, setAge] = React.useState('');

    const handleChange = (event) => {
        setAge(event.target.value);
    };

    return (
        <div className='p-4 border'>
            <div className='grid grid-cols-2 gap-12 py-12'>
                <TextField id="outlined-basic" label="Período de apuração" variant="standard" required />
                <Box sx={{ minWidth: 120 }}>
                    <FormControl variant='standard' fullWidth>
                        <InputLabel id="demo-simple-select-label">
                            As receitas do período são do mercado interno ou externo?
                        </InputLabel>
                        <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            value={age}
                            label="Age"
                            onChange={handleChange}

                        >
                            <MenuItem value={10}>Apenas mercado interno</MenuItem>
                            <MenuItem value={20}>Apenas mercado externo</MenuItem>
                            <MenuItem value={30}>Mercado interno e externo</MenuItem>
                        </Select>
                    </FormControl>
                </Box>
            </div>

            <Typography variant='h6'>Mercado interno</Typography>
            <Typography>Receita dos últimos meses*</Typography>
            <Typography>
                Informe o RBT12 ou a receita de cada mês e calculamos o RBT12 para você.
            </Typography>
            <div className='flex items-center'>
                <TextField id="outlined-basic" label="RBT12 ou RBT12 proporcional" variant="standard" required sx={{ width: '35ch', my: 2, mr: 4 }} />
                <Typography>
                    <span className='font-bold'>Faixa 4: </span>
                    R$ 720.001,00 a R$ 1.800.000,00
                </Typography>
            </div>
            <Typography>ou</Typography>
            <div className='grid grid-cols-6 gap-4 mb-4'>
                <TextField id="outlined-basic" label="Nov/19" variant="standard" required />
                <TextField id="outlined-basic" label="Out/19" variant="standard" required />
                <TextField id="outlined-basic" label="Set/19" variant="standard" required />
                <TextField id="outlined-basic" label="Ago/19" variant="standard" required />
                <TextField id="outlined-basic" label="Jul/19" variant="standard" required />
                <TextField id="outlined-basic" label="Jun/19" variant="standard" required />
                <TextField id="outlined-basic" label="Mai/19" variant="standard" required />
                <TextField id="outlined-basic" label="Abr/19" variant="standard" required />
            </div>

            <Typography variant='h6'>Mercado externo</Typography>
            <Typography>Receita dos últimos meses*</Typography>
            <Typography>
                Informe o RBT12 ou a receita de cada mês e calculamos o RBT12 para você.
            </Typography>
            <TextField id="outlined-basic" label="RBT12 ou RBT12 proporcional" variant="standard" required sx={{ width: '35ch', my: 2 }} />
            <Typography>ou</Typography>
            <div className='grid grid-cols-6 gap-4 mb-4'>
                <TextField id="outlined-basic" label="Nov/19" variant="standard" required />
                <TextField id="outlined-basic" label="Out/19" variant="standard" required />
                <TextField id="outlined-basic" label="Set/19" variant="standard" required />
                <TextField id="outlined-basic" label="Ago/19" variant="standard" required />
                <TextField id="outlined-basic" label="Jul/19" variant="standard" required />
                <TextField id="outlined-basic" label="Jun/19" variant="standard" required />
                <TextField id="outlined-basic" label="Mai/19" variant="standard" required />
                <TextField id="outlined-basic" label="Abr/19" variant="standard" required />
            </div>

            <Typography variant='h6'>Folha de pagamento dos últimos meses</Typography>
            <Typography>Informe o total ou a receita de cada mês e calculamos para você. Este campo é necessário somente se houver alguma receita sujeita ao Fator R.</Typography>
            
            <TextField id="outlined-basic" label="Total" variant="standard" required sx={{ width: '35ch', my: 2 }} />
            <Typography>ou</Typography>
            <div className='grid grid-cols-6 gap-4'>
                <TextField id="outlined-basic" label="Nov/19" variant="standard" required />
                <TextField id="outlined-basic" label="Out/19" variant="standard" required />
                <TextField id="outlined-basic" label="Set/19" variant="standard" required />
                <TextField id="outlined-basic" label="Ago/19" variant="standard" required />
                <TextField id="outlined-basic" label="Jul/19" variant="standard" required />
                <TextField id="outlined-basic" label="Jun/19" variant="standard" required />
                <TextField id="outlined-basic" label="Mai/19" variant="standard" required />
                <TextField id="outlined-basic" label="Abr/19" variant="standard" required />
            </div>

        </div>
    )
}