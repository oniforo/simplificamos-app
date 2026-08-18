import { useState, useEffect } from 'react'
import TaxDistributionTable from '@/app/components/TaxDistributionTable'

const Step5 = ({
    openMonth, openYear, simplesSince, /* Step 1 */
    calcMonth, calcYear, /* Step 2 */
    annex, hasFactor, revenue, payroll, currentIncome, /* Step 3 */
    changedTaxes, setChangedTaxes /* Step 4 */
}) => {

    const [apiResponse, setApiResponse] = useState({})
    const tableProps = {
        apiResponse, changedTaxes, setChangedTaxes
    }

    useEffect(() => {
        const apiCall = async () => {
            const taxes = await fetch('/api/simplificamos', {
                method: 'POST',
                body: JSON.stringify({
                    annex,
                    rbt12: revenue.reduce((a, b) => a + b),
                    rpa: currentIncome,
                    fs12: payroll.reduce((a, b) => a + b),
                    rFactor: hasFactor,
                    abroad: ''
                })
            })
            setApiResponse(await taxes.json())
        }
        apiCall()
    }, [])

    const abertura = (month, year) => {
        const m = month < 10 ? `0${month}` : month
        return `${m}/${year}`
    }

    return (
        <div className='grow flex flex-col justify-center items-center'>
            
            <div className='flex justify-between border rounded-md m-2'>
                <div className='p-4'>Data de abertura<br/> {abertura(openMonth, openYear)}</div>
                <div className='p-4'>Opção pelo Simples<br/> {simplesSince}</div>
                <div className='p-4'>Período de apuração<br/> {abertura(calcMonth, calcYear)}</div>
            </div>

            <div className='flex justify-between border rounded-md m-2'>
                <div className='p-4'>Anexo: {annex}</div>
                <div className='p-4'>Fator R: {hasFactor ? '✅' : '❌'}</div>
            </div>

            <div className='flex justify-between border rounded-md m-2'>
                <div className='p-4'>RBT12<br/> {revenue.reduce((a, b) => a + b).toFixed(2)}</div>
                <div className='p-4'>FS12<br/> {payroll.reduce((a, b) => a+ b).toFixed(2)}</div>
                <div className='p-4'>Receita PA<br/> {currentIncome.toFixed(2)}</div>
            </div>
            

            <div className='px-12 text-center m-2'>
                <TaxDistributionTable {...tableProps} readOnly />
            </div>

            <div className='mt-4'>
                Total devido: R$ {
                    apiResponse.distributed_amount_due && 
                    Object.values(apiResponse.distributed_amount_due).reduce((a, b) => a + b).toFixed(2)
                }
            </div>
            <div className='text-slate-300'>
                [debug] Alterações manuais: {JSON.stringify(changedTaxes)}
            </div>

        </div>
    )
}

export default Step5