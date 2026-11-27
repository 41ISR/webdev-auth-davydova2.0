import { useNavigate } from "react-router-dom"
import { useUserStore } from "../store/useUserStore"
import { useEffect } from "react"

export const AuthGuard = ({children}) => {
    const session = useUserStore(state => state.session)
    const navigate = useNavigate() 

    useEffect(() => {
        if (!session.token) navigate('/signin')
    }, [])

    if (!session?.token) return <></>

    return children
}