import axios from "axios";
import Chat from "../models/Chat.js";
import User from "../models/User.js";
import imagekit from "../configs/imageKit.js";
import openai from "../configs/openai.js";

// Text-based AI Chat Message Controller
export const textMessageController = async (req, res) => {
    try{
        const userId = req.user.id

        //  check credits
        if(req.user.credits<1){
            return res.json({success:false, message:"You dont have enough credits to use this features"})
           
        }

        const {chatId, prompt} = req.body
    
        const chat= await Chat.findOne({userId,_id:chatId})
        chat.messages.push({ role:"user", content:prompt,timestamp:Date.now(), isImage:false })

     const {choices} = await openai.chat.completions.create({
    model: "gemini-flash-latest",
    messages: [
        
        {
            role: "user",
            content: prompt,
        },
    ],
});

const reply ={...choices[0].message, timestamp:Date.now(), isImage:false}

chat.messages.push(reply)
await chat.save()
await User.updateOne({_id:userId}, {$inc: {credits:-1}})
return res.json({success:true, reply, chatId}) 

    } catch (error) {
    res.json({success:false, message:error.message})
    
    }
}

// Image Generation Message Controller
export const imageMessageController=async(req,res)=>{
    try{
        const userId=req.user._id;
        // Check credits
        if(req.user.credits<2){
            return res.json({success:false, message:"You dont have enough credits to use this features"})

        }
        const {prompt,chatId,isPublished}=req.body
        // find chat
        const chat= await Chat.findOne({userId,_id:chatId})

        // push user message
        chat.messages.push({
            role:"user",
            content:prompt,
            timestamp:Date.now(),
            isImage:false});


       //encode prompt
       const encodedPrompt= encodeURIComponent(prompt)
       
    // construct imagekit AI generation URL
    const generatedImageUrl=`${process.env.IMAGEKIT_URL_ENDPOINT}/ik-genimg-prompt-${encodedPrompt}/quickgpt/${Date.now()}.png?tr=w-800,h-800`;

    // ImageKit generates the AI image asynchronously: the first fetch(es) return a small
    // "asset is currently being prepared" placeholder (text/html) instead of the actual image,
    // so poll until a real image comes back (by content-type) or we give up. It can take up to
    // ~50s, and the returned format isn't guaranteed to be PNG (often comes back as JPEG).
    let aiImageResponse;
    let isReady = false;
    for (let attempt = 0; attempt < 25 && !isReady; attempt++) {
        aiImageResponse = await axios.get(generatedImageUrl, { responseType: "arraybuffer" });
        isReady = (aiImageResponse.headers['content-type'] || '').startsWith('image/');
        if (!isReady) await new Promise((resolve) => setTimeout(resolve, 2500));
    }
    if (!isReady) {
        throw new Error("Image generation timed out, please try again");
    }

    const imageContentType = aiImageResponse.headers['content-type'];

    // convert to base64
    const base64Image=`data:${imageContentType};base64,${Buffer.from(aiImageResponse.data, 'binary').toString('base64')}`;

    // upload to imagekit media library
    const uploadResponse=await imagekit.upload({
        file:base64Image,
        fileName:`${Date.now()}.png`,
        folder:"quickgpt"
    })

    const reply={
        role: 'assistant',
        content:uploadResponse.url,
        timestamp:Date.now(),
        isImage:true,
         isPublished:Boolean(isPublished),
        }

        chat.messages.push(reply)
        await chat.save()

        await User.updateOne({_id:userId}, {$inc: {credits:-2}})

        res.json({success:true,reply})

    } catch(error){
        res.json({success:false, message:error.message})
    }
}

