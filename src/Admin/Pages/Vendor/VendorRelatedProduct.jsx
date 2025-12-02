import React, { useEffect, useState } from "react";

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Button,
  Text,
  Box,
  Flex,
  Checkbox,
  Image, FormLabel,
  Stack,
  Skeleton
} from "@chakra-ui/react";

import Search from "../../Fucntions/search/Search";
import { useSelector } from "react-redux";
import { getSearchedData } from "../../redux/Admin/AppReducer/Products/action";

const VendorRelatedProduct = ({ name, color, heading, onClick,
  associatedproducts,setAssociatedproducts,setshowVendorProductEdit,
 }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const searched = useSelector((state) => state.ProductReducer.searched);
  // const { id } = useParams();
  // const dispatch = useDispatch();
  // const toast = useToast();
  const [newassociatedproducts,setNewAssociatedProducts]=useState([])
 
  function handleaddingProductCheckbox(e, item) {
   
    if (e.target.checked) {
      let arr = [...newassociatedproducts];
      arr.push(item);
      setNewAssociatedProducts(arr);
      
    } else {
      let arr = [...newassociatedproducts];
      arr=arr.filter((i)=>i!==item)
      setNewAssociatedProducts(arr);
  
    }
  }

  
  function NoProductAdded(){
   setNewAssociatedProducts(associatedproducts)
   onClose()
  }
  
  function mappeditem(searched) {
    if (searched.partnerList) {
      return searched.partnerList;
    } else {
      return searched.products;
    }
  }


  function SaveVendorProductInfo() {
    let arr=[...newassociatedproducts]
    setAssociatedproducts(arr)
    setshowVendorProductEdit(true)
  
    // const data = {
    //   partner_id: id,
    //   associated_products: addedProducts,
    // };
    // dispatch(
    //   UpdateVendorDetails(
    //     `${process.env.REACT_APP_API_URL}/partner/update`,
    //     data,
    //     toast
    //   )
    // );
     onClose();
  }

  
 
  useEffect(() => {
  //  //(associatedproducts,"checking")
  setNewAssociatedProducts(associatedproducts)
    mappeditem(searched);
  }, [searched.length,associatedproducts]); 
  //(searched,"searched")
  return (
    <>
      <Button
        colorScheme={color}
        onClick={() => {
          onOpen();
        }}
        fontSize={{base:"12px",md:"16px" ,lg:"16px"}}
      >
        {name}
      </Button>

      <Modal
      closeOnOverlayClick={false}
        isOpen={isOpen}
        onClose={onClose}
        size="xl"
        blockScrollOnMout={true}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{heading}</ModalHeader>
          <ModalCloseButton onClick={NoProductAdded} />
          <ModalBody>
            
            <Box fontWeight="bold" mb="1rem">
              <Search
                filter={["title", "type", "tags", "id", "sku"]}
                placeholder="Search Your Product .."
                 dispatchfunction={getSearchedData}
                urltodispatch={`${process.env.REACT_APP_API_URL}/product/all`}
              />
            </Box>
           {Object.keys(searched).length === 0 ?<Stack >
<Skeleton height='20px' />
  <Skeleton height='20px' />
  <Skeleton height='20px' />
  <Skeleton height='20px' />
  <Skeleton height='20px' />
  <Skeleton height='20px' />
</Stack>: <Flex overflowY="scroll" direction="column"
            maxHeight="400px">
              {Object.keys(searched).length !== 0 &&
                mappeditem(searched).map((item, i) => (
                  <FormLabel
                    key={i}
                    height="30px"
                    p="6"
                    alignItems="center"
                    gap="20px"
                    display="inline-flex" 
                    _hover={{ bg: "gray.100", cursor: "pointer" }}
                   
                  >
                    <Checkbox
                      size="md"
                      isChecked={newassociatedproducts.includes(item.id)}
                     onChange={(e) => handleaddingProductCheckbox(e, item.id)}
                    />
                   {searched.products? <Image
                      src={item.images[0]}
                      style={{ height: "30px", width: "30px" }}
                    />:null}

                    <Text textAlign="center" alignItems="center">
                      {item.title}
                    </Text>
                  </FormLabel>
                ))}
            </Flex>}
          </ModalBody>

          <ModalFooter>
          <Button mr="10px" onClick={NoProductAdded}>Cancel</Button>
            <Button colorScheme="green" onClick={SaveVendorProductInfo}>
              Add
            </Button>
           
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default VendorRelatedProduct;
