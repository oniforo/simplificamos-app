import { NextResponse } from 'next/server'

import Simplificamos from './simplificamos'

export async function POST(request) {
    
    const {
        annex, rbt12, rpa, fs12, rFactor, abroad
    } = await request.json()

    const calculator = new Simplificamos(
        annex, rbt12, rpa, fs12, rFactor, abroad
    )

    /* console.log(calculator) */

    return NextResponse.json(calculator)

}