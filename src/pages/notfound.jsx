import {Header} from "../components/Header"

export function NotFound({cart}){
    return(
        <>
            <Header cart = {cart} />
            <h1>404 Not Found</h1>
        </>
    )
}