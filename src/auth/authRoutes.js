import express from 'express'

const app = express.Router()
app.use(express.json())


var isConnected = false

app.post('/login', (req, res) => {
    const { email, secret } = req.body ?? {}
    try {
    if(email === "user@example.com" && secret === "mysecretkey") {
        isConnected = true
        return res.status(200).json({message: "Authentication successful"})
    }
    else {
        return res.status(401).json({message: "Identifiant Invalides"})
    }}catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Error during authentication' })
    }
}
)

app.get('/logout', (req, res) => {
    try {
        isConnected = false
        return res.status(200).json({message: "Logout successful"})
    }catch (error) {
        console.log(error)
        return res.status(500).json({ message: 'Error during logout' })
    }
}
)

app.get('/status', (req,res) => {
    if(isConnected){
        return res.send('User Connected')
    }
    return res.send('User Not Connected')
})


export default app
