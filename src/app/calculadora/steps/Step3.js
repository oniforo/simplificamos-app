import { useState } from 'react'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Grid from '@mui/material/Grid'
import Input from '@mui/material/Input'
import FormHelperText from '@mui/material/FormHelperText'

import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'

import { createLabels } from '../utils'

const Step3 = ({
    annex, setAnnex,
    hasFactor, setHasFactor,
    revenue, setRevenue,
    payroll, setPayroll,
    calcMonth, calcYear,
    currentIncome, setCurrentIncome,
}) => {
    
    const labels = createLabels(calcMonth, calcYear)
    const [tabs, setTabs] = useState(0)    

    return (
        <Box sx={{ minWidth: 120 }} className='flex flex-col grow justify-center items-center'>
            
            <div className='flex'>
                <div>
                <Typography sx={{ mt: 2, mb: 1 }}>
                    Anexo
                </Typography>
                <FormControl sx={{width: 300, m: 2, mb: 0}}>
                    <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={annex}
                        label="Age"
                        onChange={e => setAnnex(e.target.value)}
                    >
                        {
                            [...Array(5).keys()].map(i => (
                                <MenuItem key={i} value={i + 1}>Anexo {i + 1}</MenuItem>
                            ))
                        }
                    </Select>
                </FormControl>
                {/* Checkbox Fator R */}
                <FormControlLabel 
                    control={
                        <Checkbox 
                            checked={hasFactor} 
                            onChange={() => setHasFactor(!hasFactor)} 
                        />
                    } 
                    label="Fator R" 
                    sx={{display: 'block', m: 0, ml: 1}}
                    disabled={annex !== 3 && annex !== 5}
                />
                </div>

                <div>
                <Typography sx={{ mt: 2, mb: 1 }}>
                    Receita (PA)
                </Typography>
                <FormControl sx={{width: 300, m: 2, mb: 0}}>
                    <Input 
                        value={currentIncome} 
                        onChange={e => setCurrentIncome(Number(e.target.value))} 
                    />
                </FormControl>
                </div>

                {/* <div>
                <Typography sx={{ mt: 2, mb: 1 }}>
                    Folha de salários (PA)
                </Typography>
                <FormControl sx={{width: 300, m: 2, mb: 0}}>
                    <Input 
                        value={currentPayroll} 
                        onChange={e => setCurrentPayroll(Number(e.target.value))} 
                    />
                </FormControl>
                </div> */}

            </div>                    

            <Tabs value={tabs} onChange={(e, value) => setTabs(value)} centered>
                <Tab label="Receita Bruta" />
                <Tab label="Folha de Salários" />                
            </Tabs>
            
            {/* Detailed Revenue Tab */}
            <div hidden={tabs !== 0}>
                <div className='flex flex-col items-center'>
                    <Grid container spacing={2} className='px-12 mt-0'>
                        {
                            [...Array(12).keys()].map(i => {
                                return (
                                    <Grid key={i} item xs={2}>
                                        <FormControl variant="standard" sx={{ m: 1 }}>
                                            <Input value={revenue[i]} onChange={e => {
                                                const rev = [...revenue]
                                                rev[i] = Number(e.target.value)                     
                                                setRevenue(rev)                                        
                                            }} />
                                            <FormHelperText>{labels[i]}</FormHelperText>
                                        </FormControl>
                                    </Grid>
                                )
                            })
                        }
                    </Grid>
                    <Typography className='mt-8'>
                        Total: R$ {revenue.reduce((a, b) => a + b).toFixed(2)}
                    </Typography>
                </div>
            </div>

            {/* Detailed Payroll Tab */}
            <div hidden={tabs !== 1}>
                <div className='flex flex-col items-center'>
                    <Grid container spacing={2} className='px-12 mt-0'>
                        {
                            [...Array(12).keys()].map(i => {
                                return (
                                    <Grid key={i} item xs={2}>
                                        <FormControl variant="standard" sx={{ m: 1 }}>
                                            <Input value={payroll[i]} onChange={e => {
                                                const pay = [...payroll]
                                                pay[i] = Number(e.target.value)                     
                                                setPayroll(pay)
                                            }} />
                                            <FormHelperText>{labels[i]}</FormHelperText>
                                        </FormControl>
                                    </Grid>
                                )
                            })
                        }
                    </Grid>
                    <Typography className='mt-8'>
                        Total: R$ {payroll.reduce((a, b) => a + b).toFixed(2)}
                    </Typography>
                </div>
            </div>

        </Box>
    )
}



export default Step3