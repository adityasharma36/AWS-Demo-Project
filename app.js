
import express from 'express'
import ip from 'ip'

const server = express();


server.get('/ping',(req,res)=>{
    res.status(200).json({
        success:"ping pong",
        serverIp :ip.address()
    })
})

server.listen(3000,()=>{
    console.log('server started on port 3000')
})