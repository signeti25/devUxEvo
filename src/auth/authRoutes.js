import express from 'express'

const app = express.Router()
app.use(express.json())

app.post('/login', (req, res) => {
    const { email, secret } = req.body ?? {}
    try {
    if(email === "user@example.com" && secret === "mysecretkey") {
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

export default app
