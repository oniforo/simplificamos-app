'use client'

import { useState } from 'react'

import { Poiret_One } from 'next/font/google'
const poiret = Poiret_One({ subsets: ['latin'], weight: ['400'], display: 'swap'})

import { Step1, Step2, Step3, Step4, Step5 } from './steps'

import Box from '@mui/material/Box'
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

const steps = [
    'Abertura', 
    'Mês de apuração', 
    'Receitas e anexo', 
    'Total devido', 
    'Resumo da apuração'
]

const Calculadora = () => {
    
    /* Step 1 */
    const [openMonth, setOpenMonth] = useState()
    const [openYear, setOpenYear] = useState()
    const [simplesSince, setSimplesSince] = useState(2018)
    
    const step1Props = {
        openMonth, setOpenMonth,
        openYear, setOpenYear,
        simplesSince, setSimplesSince
    }

    /* Step 2 */
    const [calcMonth, setCalcMonth] = useState(new Date().getMonth())
    const [calcYear, setCalcYear] = useState(new Date().getFullYear())

    const step2Props = {
        calcMonth, setCalcMonth,
        calcYear, setCalcYear
    }

    /* Step 3 */
    const [annex, setAnnex] = useState(1)
    const [hasFactor, setHasFactor] = useState(false)
    const [revenue, setRevenue] = useState([...Array(12)].fill(0))    
    const [payroll, setPayroll] = useState([...Array(12)].fill(0))
    const [currentIncome, setCurrentIncome] = useState(0)

    const step3Props = {
        annex, setAnnex,
        hasFactor, setHasFactor,
        revenue, setRevenue,
        payroll, setPayroll,
        currentIncome, setCurrentIncome
    }

    /* Step 4 */
    const [changedTaxes, setChangedTaxes] = useState({})

    const step4Props = {
        changedTaxes, setChangedTaxes
    }

    const [activeStep, setActiveStep] = useState(0)
    const [skipped, setSkipped] = useState(new Set())

    const isStepOptional = (step) => {
        return step === 1
    }

    const isStepSkipped = (step) => {
        return skipped.has(step)
    }

    const handleNext = () => {
        let newSkipped = skipped
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values())
            newSkipped.delete(activeStep)
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1)
        setSkipped(newSkipped)
    }

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1)
    }

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.")
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1)
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values())
            newSkipped.add(activeStep)
            return newSkipped
        })
    }

    const handleReset = () => {
        setActiveStep(0)
    }

    return (
        <div className='p-8 flex flex-col items-center min-h-screen'>
            <div 
                className={poiret.className} 
                style={{
                    marginBottom: 40, textAlign: 'right', userSelect: 'none', 
                    /* border: '1px solid black' */
                }}
                >
                <div 
                    className='text-6xl -mb-2'
                >simplificamos</div>
                <div className='text-2xl'>.app</div>
            </div>

            <Box sx={{ width: '100%' }} className='grow flex flex-col'>
                <Stepper activeStep={activeStep} alternativeLabel>
                    {steps.map((label, index) => {
                    const stepProps = {}
                    const labelProps = {}
                    if (isStepOptional(index)) {
                        labelProps.optional = (
                        <Typography variant="caption">Optional</Typography>
                        )
                    }
                    if (isStepSkipped(index)) {
                        stepProps.completed = false
                    }
                    return (
                        <Step key={label} {...stepProps}>
                        <StepLabel {...labelProps}>{label}</StepLabel>
                        </Step>
                    )
                    })}
                </Stepper>
                {
                    activeStep === steps.length ? (
                        <>
                            <div className='grow flex flex-col justify-center items-center'>
                                <div 
                                    className={poiret.className} 
                                    style={{
                                        marginBottom: 40, textAlign: 'center', userSelect: 'none', 
                                        /* border: '1px solid black' */
                                    }}
                                    >
                                    <div className='text-6xl -mb-2'>fim</div>
                                    <div className='text-4xl -mb-2'>o que fazer aqui?</div>
                                </div>
                            </div>
                            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                <Box sx={{ flex: '1 1 auto' }} />
                                <Button onClick={handleReset}>Nova apuração</Button>
                            </Box>
                        </>
                    ) : (
                    
                        <div className='grow flex flex-col'>
                            { activeStep === 0 && <Step1 {...step1Props} /> }
                            { activeStep === 1 && <Step2 {...step2Props} /> }
                            { activeStep === 2 && <Step3 {...step2Props} {...step3Props} /> }
                            { activeStep === 3 && <Step4 {...step1Props} {...step2Props} {...step3Props} {...step4Props} /> }
                            { activeStep === 4 && <Step5 {...step1Props} {...step2Props} {...step3Props} {...step4Props} /> }
                        
                            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                                <Button
                                    color="inherit"
                                    disabled={activeStep === 0}
                                    onClick={handleBack}
                                    sx={{ mr: 1 }}
                                >
                                    Anterior
                                </Button>
                                
                                <Box sx={{ flex: '1 1 auto' }} />
                                
                                {isStepOptional(activeStep) && (
                                    <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                        Pular
                                    </Button>
                                )}

                                <Button onClick={handleNext}>
                                    {activeStep === steps.length - 1 ? 'Finalizar' : 'Próximo'}
                                </Button>
                            </Box>

                        </div>
                )}
            </Box>
            
        </div>
    )
}

export default Calculadora