import axios from "axios"



const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})

//Handling the register api 
export async function register({ name, email, password}){
    try{
        const response = await api.post("/api/auth/register", {
            username: name, email, password
        })

        return response.data
} catch (err){
    console.log(err);
}
}




//Handling the login api

export async function login({email, password}){
    try{
        const response = await api.post("/api/auth/login", {
            email, password
        })
        return response.data
    }catch (err){
        console.log(err);

    }
}




//handling logout api
export async function logout(){
    try{
    const response = await api.get("/api/auth/logout")
    return response.data

}catch(err){
    console.log(err);
}
}




//handling getme api(user details)

export async function getMe(){
    try{
        const response = await api.get("/api/auth/get-me")
        return response.data
}catch(err){
    console.log(err);
}
}

