import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { register, login, logout } from "../services/auth.api";

export const useAuth = () =>{

    const context = useContext(AuthContext)
    const {user, setUser, loading, setLoading} = context

    const handleLogin = async ({email, password}) => {
        setLoading(true)

        try{
            const data = await login({ email, password})
        setUser(data.User)
        } catch(err){

        }finally{
        setLoading(false)
    }
}


    const handleRegister = async ({name, email, password}) => {
        setLoading(true)

        try{
        const data = await register({ name, email, password})
        setUser(data.User)}
        catch(err){

        }finally{
        setLoading(false)
    }
}

    const handleLogout = async () => {
        setLoading(true)

        try{
        const data =  await logout()
        setUser(null)}catch(err){

        }finally{
        setLoading(false)
    }
}

    return {user,loading,handleRegister, handleLogin, handleLogout}

}
