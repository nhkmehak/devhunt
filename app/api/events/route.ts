import { NextRequest, NextResponse.json({message: "failed attempt"}) } from "next/server";

export async function POST(req:NextRequest) {
    try{

    }catch(e){
        console.log("some error occur"+e)
        NextResponse.json({message: "failed attempt"})
    }

    
}