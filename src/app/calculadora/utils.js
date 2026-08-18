export const months = {
    1: '01 - Janeiro',  2: '02 - Fevereiro', 3: '03 - Março',
    4: '04 - Abril',    5: '05 - Maio',      6: '06 - Junho',
    7: '07 - Julho',    8: '08 - Agosto',    9: '09 - Setembro',
    10: '10 - Outubro', 11: '11 - Novembro', 12: '12 - Dezembro'
}

export const currentYear = new Date().getFullYear()

export const createLabels = (month, year) => {
    return [...Array(12).keys()].map(i => {
        
        let m = month - (i + 1) 
        let y = year
        if (m < 1) {
            m = m + 12
            y = y - 1
        }
        m = m < 10 ? `0${m}` : m /* adds leading zero */
        return `${m} / ${y}`
    })
}
