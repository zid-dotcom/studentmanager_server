import baseURL from "./baseURL";
import axios from "axios";


export const addstudentApi=async(data)=>{
    return await axios.post(`${baseURL}/add`,data)
}
export const getallstudentsApi=async()=>{
    return await axios.get(`${baseURL}/get`)
}
export const deletestudentbyID=async(id)=>{
    return await axios.delete(`${baseURL}/delete/${id}`)
}

 export const getstudentbyID=async(id)=>{
    return await axios.get(`${baseURL}/get/${id}`)

}

export const updatestudentApi=async(id,data)=>{
    return await axios.put(`${baseURL}/update/${id}`,data)
}