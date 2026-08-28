import { Children } from "react"
import { UserContext } from "../context/userContext"

function UserProviders( children) {
    const user = {
        avatar:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJisYmk8Tr9xblNKjFvPGPMBdzl65uig5GH3yczGqJXA&s',
        name:'mike',
    }
    return (
        <UserContext value={user}>
            {children }
        </UserContext>
    )
}
export default UserProviders