import { IconButton, Input, InputGroup, InputRightElement } from "@chakra-ui/react"
import { useState } from "react"
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"

export const PasswordInput = ({ value, onChange, placeholder = 'Password', ...rest }) => {
    const [show, setShow] = useState(false)
    return (
        <InputGroup>
            <Input type={show ? 'text' : 'password'} placeholder={placeholder} value={value}
                onChange={onChange} pr='44px' {...rest} />
            <InputRightElement>
                <IconButton aria-label='show password' variant='ghost' size='sm' onClick={() => setShow(!show)}
                    icon={show ? <AiOutlineEyeInvisible size='18px' /> : <AiOutlineEye size='18px' />} />
            </InputRightElement>
        </InputGroup>
    )
}
