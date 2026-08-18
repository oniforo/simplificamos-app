import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

import { months, currentYear } from '../utils'

const Step2 = ({
    calcMonth, setCalcMonth,
    calcYear, setCalcYear
}) => {
    
    return (
        <Box sx={{ minWidth: 120 }} className='grow flex flex-col justify-center items-center'>
            <Typography sx={{ mt: 2, mb: 1 }}>
                Período de apuração
            </Typography>
            <div>
            <FormControl sx={{width: 300, m: 2}}>
                <InputLabel id="demo-simple-select-label">Mês</InputLabel>
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={calcMonth}
                    label="Age"
                    onChange={e => setCalcMonth(e.target.value)}
                >
                    {
                        Object.entries(months).map(([k, v]) => (
                            <MenuItem key={k} value={k}>{v}</MenuItem>
                        ))
                    }                    
                </Select>
            </FormControl>
            <FormControl sx={{width: 300, m: 2}}>
                <InputLabel id="demo-simple-select-label">Ano</InputLabel>
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={calcYear}
                    label="Age"
                    onChange={e => setCalcYear(e.target.value)}
                >
                    {
                        [...Array(currentYear - 2017).keys()].map(i => {
                            const a = currentYear - i
                            return <MenuItem key={a} value={a}>{a}</MenuItem>
                        })
                    }
                </Select>
            </FormControl>
            </div>
        </Box>
    )
}

export default Step2