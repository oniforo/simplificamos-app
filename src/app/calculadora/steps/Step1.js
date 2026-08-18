import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'

import { months, currentYear } from '../utils'

const Step1 = ({
    openMonth, setOpenMonth,
    openYear, setOpenYear,
    simplesSince, setSimplesSince
}) => {
    
    return (
        <Box sx={{ minWidth: 120 }} className='grow flex flex-col justify-center items-center'>
            <Typography sx={{ mt: 2, mb: 1 }}>
                Data de abertura da empresa
            </Typography>
            <div>
            <FormControl sx={{width: 300, m: 2}} required>
                <InputLabel id="demo-simple-select-label">Mês</InputLabel>
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={openMonth}
                    label="Age"
                    onChange={e => setOpenMonth(e.target.value)}
                >
                    {
                        Object.entries(months).map(([k, v]) => {
                            return <MenuItem key={k} value={k}>{v}</MenuItem>
                        })
                    }                    
                </Select>
            </FormControl>
            <FormControl sx={{width: 300, m: 2}} required>
                <InputLabel id="demo-simple-select-label">Ano</InputLabel>
                <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={openYear}
                    label="Age"
                    onChange={e => {
                        e.target.value > 2018 && setSimplesSince(e.target.value)
                        setOpenYear(e.target.value)
                    }}
                >
                    { 
                        [...Array(100).keys()]
                            .map(i => currentYear - i)
                            .map(year => (
                                <MenuItem key={year} value={year}>{year}</MenuItem>
                            ))
                    }
                </Select>
            </FormControl>
            </div>
            <Typography sx={{ mt: 2, mb: 1 }}>
                Optante pelo Simples desde
            </Typography>
            <FormControl sx={{width: 300, m: 2}}>
                <InputLabel id="demo-simple-select-label3">Opção pelo Simples Nacional</InputLabel>
                <Select
                    labelId="demo-simple-select-label3"
                    id="demo-simple-select"
                    value={simplesSince}
                    label="Age"
                    onChange={e => setSimplesSince(e.target.value)}
                >
                    {
                        [...Array(currentYear - 2017).keys()].map(i => {
                            const a = currentYear - i
                            return <MenuItem key={i} value={a}>{a}</MenuItem>
                        })
                    }
                </Select>
            </FormControl>
        </Box>       
    )
}

export default Step1