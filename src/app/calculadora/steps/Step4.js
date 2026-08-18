'use client'

import { useEffect, useState } from 'react'
import TaxDistributionTable from '@/app/components/TaxDistributionTable'

const Step4 = ({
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

    return (
        <div className='grow flex flex-col justify-center items-center'>
            <div className='px-12 text-center'>
                <TaxDistributionTable {...tableProps} />
            </div>
            <div className='mt-8'>
                Total devido: R$ {
                    apiResponse.distributed_amount_due && 
                    Object.values(apiResponse.distributed_amount_due).reduce((a, b) => a + b).toFixed(2)
                }
            </div>
            {/* <div className='mt-8'>
                {JSON.stringify(changedTaxes)}
            </div> */}
        </div>
    )

}

export default Step4