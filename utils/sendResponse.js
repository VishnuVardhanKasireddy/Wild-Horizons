export const sendRes=(res,statusCode,payLoad)=>{
    res.setHeader('Content-Type','Application/json')
    res.setHeader('Access-Control-Allow-Origin','*')
    res.setHeader('Access-Control-Allow-Methods','GET')
    res.statusCode=statusCode
    res.end(JSON.stringify(payLoad))
}