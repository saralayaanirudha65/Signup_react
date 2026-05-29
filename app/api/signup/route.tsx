import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    const {email,password,cpassword} = await request.json();
    return new Response(JSON.stringify({message:"User Registered Successfully"}), {status: 201});
    
}