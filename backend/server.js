import emailValidation from "./Validations/emailValidation.js";
import express from 'express'

const app = express()
app.use(express.json())

app.get("/", (req, res) => {
    console.log("This is for get");
    
})
//This is for Check Email validation.
app.post("/email-validate",async (req, res) => {
    try {
        const { email } = req.body
        const emailStatus = await emailValidation(email)
        res.send({
            Email:email,
            EmailStatus: emailStatus,
         })
       
        
    } catch (error) {
        console.log("Error ocur while email validations");
        
    }
})

app.listen(3000, () => {
    console.log("This is server runniung on port 3000");
})