import type { ComponentPropsWithoutRef, ReactNode } from "react"

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  children: ReactNode
}

function Button({ type = "button", children, ...rest }: ButtonProps) {
  return (
    <button type={type} {...rest} className="btn">
      {children}
    </button>
  )
}

export default Button