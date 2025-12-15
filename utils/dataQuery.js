export const getDataByQuery=(data,queryObj)=>{
    const {continent,is_open_to_public}=queryObj
    if(continent){
        data=data.filter(destination=>{
           return destination.continent.toLowerCase()===continent.toLowerCase()
        })
    }
    if(is_open_to_public){
        data=data.filter(destination=>{
          return  destination.is_open_to_public===JSON.parse(is_open_to_public)
        })
    }
    return data
}