
import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import User from "@/models/User";

export async function GET(request) {
    try {

        const Url = request.url
        let result = true
        let getuser=[]
        const user =Url.split("/getusers/")[1]
        // console.log("get user",user)


        await connectDB()
         getuser = await User.find({ email: { $ne: user } })
         
        console.log("got user",getuser)

        




        return new Response(JSON.stringify(getuser), { status: 200 });
    } catch (err) {
        console.error(err);
        return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
    }
}