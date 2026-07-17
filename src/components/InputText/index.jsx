export function InputText({label, value, onChange, type, children,...props}) {
    return (
        <label>
            {label}
            <input type={type} value ={value} onChange={onChange} {...props}>{children}</input>
        </label>
    )
}