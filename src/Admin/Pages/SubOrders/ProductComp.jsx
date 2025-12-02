import { Box, Button, Flex, Heading, Icon, Image } from '@chakra-ui/react';
import React from 'react';
import { Table, Tbody, Tr, Td, IconButton } from '@chakra-ui/react';
import { DeleteIcon } from '@chakra-ui/icons';
import { useSelector } from 'react-redux';


const ProductComp = ({product_id, product_image ,product_titile , product_sku ,product_price , product_quantity}) => {
  const suborder = useSelector((state) => state.OrderReducer.order);

  const handleDelete = (productId) => {
    // Implement delete functionality here
    
  };

  return (
    <Box
    boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
    backgroundColor="white"
    borderRadius="7px"
     pb="4"
     
   size={{ base: '30%', md: '60%', lg: '90%' }}
    >
<Flex p="3" alignItems={"center"} gap={"5px"} >     
<Icon viewBox='0 0 200 200' color='red.500' boxSize={5} >
  <path
    fill='currentColor'
    d='M 100, 100 m -75, 0 a 75,75 0 1,0 150,0 a 75,75 0 1,0 -150,0'
  />
</Icon> 
<Heading size={'md'} color={"black"} fontWeight={"400"} textAlign={"left"}>Unfullfilled</Heading>      
 {/* <Icon   fill='currentColor' viewBox='0 0 200 200'  color='red.500' as={FiCircle} boxSize={4} /> */}
 </Flex> 
     

<Box p={2} boxSizing="border-box" >
      <Table colorScheme="gray" 
       size={{ base: '30%', md: '60%', lg: '50%' }}
       >
        <Tbody >
            <Tr  key={product_id} >
              <Td whiteSpace="nowrap">
              <div style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>
                <Image src={product_image} alt={product_titile} w={20} h={20} whiteSpace="nowrap"  />
                </div>
              </Td>
              <Td whiteSpace="nowrap">
                <Box boxSizing="border-box" fontWeight="bold" color={"black"}>{product_titile}</Box>
                <Box boxSizing="border-box" fontSize="sm" color={"black"}>{product_sku}</Box>
              </Td>
              <Td></Td>
              
              <Td whiteSpace="nowrap" color={"black"}>Rs.{product_price} x {product_quantity}</Td>
              <Td whiteSpace="nowrap" color={"black"}>Rs.{product_price * product_quantity}</Td>
              <Td>
              <IconButton
                  icon={<DeleteIcon />}
                  variant="ghost"
                  colorScheme="red"
                  onClick={() => handleDelete(product_id)}
                />
              </Td>
            </Tr>
        
        </Tbody>
      </Table>
    </Box>

    {/* <Divider size={1} my={2} borderBottomColor={'grey'} />  */}

  <Box pr="15px" my={2} display="flex" justifyContent="flex-end"> <Button colorScheme='green'>Fullfill Item</Button>  </Box> 
    </Box>

    
  )
}

export default ProductComp
