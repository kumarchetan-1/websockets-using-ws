import express from "express"
import { createClient } from "redis"

const app = express()
app.use(express.json())

const client = createClient()
client.connect()

app.post("/submit", async (req, res)=>{
    const {problemId, userId, language, code} = req.body
    // Push this to a database prisma.submission.create()
    try {
        await client.lPush("submittion", JSON.stringify({ problemId, userId, language, code }))

    res.json({
        message: "Submission received!"
    })  
    } catch (error) {
        res.json({
            message: "Submission failed",
            error
        })
    }
})

app.listen(3000)