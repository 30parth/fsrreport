import { cn } from "@/lib/utils"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Asterisk } from "lucide-react"

interface InputProps {
    className: string,
    showLabel?: boolean,
    labelName?: string,
    type: string,
    value: string,
    placeholder?: string,
    setData: (value: string) => void,
    isMandatory?: boolean,
    disabled?: boolean
}

const InputLayout: React.FC<InputProps> = ({
    className,
    showLabel = true,
    labelName,
    type,
    value,
    placeholder,
    setData,
    isMandatory = false,
    disabled = false

}) => {
    // this is a common input layout component
    //  here you need to pass props for label, input type, placeholder and className for styling   ? is a optional props
    return (
        <div className={cn(className, 'mb-4')}>
            {showLabel &&
                <Label
                    htmlFor={labelName}
                    className="mb-2 flex"
                >
                    {labelName} :{isMandatory && <Asterisk color="red" size={'10'} />}
                </Label>
            }
            <Input
                id={labelName}
                type={type}
                value={value}
                placeholder={placeholder}
                required={isMandatory}
                disabled={disabled}
                onChange={(e) => setData(e.target.value)}
            />
        </div>
    )
}


export default InputLayout