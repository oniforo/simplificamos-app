import TextField from '@mui/material/TextField';

export default function Step() {
    return (
        <>
            <div className='grid grid-cols-2 gap-12 p-4 py-12'>
                <TextField id="outlined-basic" label="Nome da empresa" variant="outlined" required/>
                <TextField id="outlined-basic" label="CNPJ" variant="outlined" required />
                <TextField id="outlined-basic" label="Data de abertura da empresa" variant="outlined" required />
                <TextField id="outlined-basic" label="Optante pelo Simples desde" variant="outlined" required />
            </div>
        </>
    )
}