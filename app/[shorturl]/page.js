import { notFound, redirect } from "next/navigation"
import clientPromise from "@/lib/mongodb"

export const instant = false;

export default async function Page({ params }) {
    const shorturl = (await params).shorturl

    const client = await clientPromise;
    const db = client.db("NanoLink")
    const collection = db.collection("urls")

    const doc = await collection.findOne({shorturl: shorturl})
    
    if(doc){
         redirect(doc.url)
    }
    else{
       notFound();

  }
}