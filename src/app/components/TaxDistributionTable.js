import Grid from '@mui/material/Grid'

const TaxDistributionTable = ({ 
    apiResponse, changedTaxes, setChangedTaxes, readOnly
}) => {
    return (
        <Grid container spacing={2}>
            {
                apiResponse.tax_distribution &&
                Object.keys(apiResponse.tax_distribution).map(i => (
                    <Grid key={i} item xs={2} className='font-bold'>
                        {i}
                    </Grid>
                ))
            }
            {
                apiResponse.tax_distribution &&
                Object.keys(apiResponse.tax_distribution).map(i => (
                    <Grid key={i} item xs={2}>
                        <input 
                            value={changedTaxes[i] || apiResponse.tax_distribution[i]} 
                            onChange={e => setChangedTaxes(
                                {...changedTaxes, [i]: e.target.value}
                            )}
                            className='text-center border w-36 p-1 rounded-md'                            
                            disabled={readOnly}
                        />
                    </Grid>
                ))
            }
            {                    
                apiResponse.distributed_amount_due &&
                Object.keys(apiResponse.distributed_amount_due).map(i => (
                    <Grid key={i} item xs={2}>
                        {apiResponse.distributed_amount_due[i].toFixed(2)}
                    </Grid>
                ))
            }
        </Grid>
    )
}

export default TaxDistributionTable