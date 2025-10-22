import type { ComponentPropsWithoutRef} from "react"

type UserInputProps = ComponentPropsWithoutRef<"input">

function UserInput({ type = "text", ...rest} : UserInputProps) {
    return (
        <input type={type} {...rest} className="user-input"/>
    )
}

export default UserInput