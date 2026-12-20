
import {Container, Flex, HStack, Button, Text, useColorMode }from "@chakra-ui/react" // centers the content
import { Link } from 'react-router-dom'
import { CiSquarePlus } from "react-icons/ci"; 
import { CiBrightnessDown } from "react-icons/ci";
import { FaMoon } from "react-icons/fa6";
const NavBar = () => {
    const {colorMode, toggleColorMode} = useColorMode()
  return (
    <Container maxW={"1140px"} px = {4} >
        <Flex
            h={16}
            alignItems = {"center"}
            justifyContent = {'space-between'}
            flexDir = {{
                base:"column", 
                md:"row"
            }}
        >
            <Text
                fontSize = {{base:"22", sm: "28"}}
                bgGradient='linear(to-l, #80c2db, #4124a7)'
                textAlign = 'center'
                textTransform = 'uppercase'
                bgClip='text'
                fontWeight='bold'
            >
            <Link to={"/"}>Product Store</Link>
            </Text>
            <HStack spacing = {2} alignItems = 'center'>
                <Link to={"/create"}>
                <Button><CiSquarePlus fontSize={20}/></Button>
                </Link>
                <Link>
                <button onClick={toggleColorMode}>
                    {colorMode === 'light' ? <FaMoon fontSize={20}/> : <CiBrightnessDown fontSize={20}/> }
                    {/* <CiBrightnessDown /> */}
                </button>
                </Link>
            </HStack>
        </Flex>
    </Container>
  )
}

export default NavBar