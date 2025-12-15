import http from 'node:http'
import { getData } from './utils/db.js'
import { sendRes } from './utils/sendResponse.js'
import { getDataParams } from './utils/DataParams.js'
import { getDataByQuery } from './utils/dataQuery.js'
const  PORT=8000

const server=http.createServer(async (req,res)=>{
    const destinations= await getData()
    const urlObj=new URL(req.url,`http://${req.headers.host}`)
    const queryObj=Object.fromEntries(urlObj.searchParams)

    if(urlObj.pathname==='/api' && req.method==='GET'){
        let filterData=getDataByQuery(destinations,queryObj)

        sendRes(res,200,filterData)
    }else if(req.url.startsWith('/api/continent') && req.method==='GET'){
        const continent=req.url.split('/').pop()
        const filterData=getDataParams(destinations,'continent',continent)
        sendRes(res,200,filterData)
    }else if(req.url.startsWith('/api/country') && req.method==='GET'){
        const country=req.url.split('/').pop()
        const filterData=getDataParams(destinations,'country',country)
        sendRes(res,200,filterData)
    }
    else{
        sendRes(res,404,{error:'not found',message:'the requested route not exist'})
    }
})

server.listen(PORT,()=>{
    console.log(`server is running at http://localhost:${PORT}`)
})