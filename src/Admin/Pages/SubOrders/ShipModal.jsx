import React, { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  Divider,
  Flex,
  useToast,
} from "@chakra-ui/react";
import { FormControl, FormLabel, Input } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { UpdateSuborderData } from "../../../redux/Admin/AppReducer/orders/action";

const ShipModal = (props) => {
  const {id}=useParams()
  const dispatch=useDispatch()
  const toast=useToast()
  const [isOpenShippingModal, setIsOpenShippingModal] = useState(false);
  const suborder = useSelector((state) => state.OrderReducer.order);
  const [shippingdetails, setShippingDetails] = useState({
    country: "",
    first_name: "",
    last_name: "",
    company: "",
    address: "",
    city: "",
    phone: "",
    pin_code: "",
  });
 
  const openShippingModal = () => {
    setIsOpenShippingModal(true);
  };
  const closeShippingModal = () => {
    setIsOpenShippingModal(false);
  };
  const handleShippingDetailsEdit = (e) => {
    const { name, value } = e.target;
    if (value.charAt(0) === ' ') {
      // Remove the first character (space)
      e.target.value = value.slice(1);
      return
    }
    setShippingDetails({
      ...shippingdetails,
      [name]: value,
    });
  };

  const isSaveDisabled = Object.values(shippingdetails).some((value) => value === "")
   
  function handleShippingSaveApiHit(){

    let newSuborder={...suborder}
    newSuborder.shipping_address={...newSuborder.shipping_address,
        address1:shippingdetails.address,
        city:shippingdetails.city,
        company:shippingdetails.company,
        country:shippingdetails.country,
        first_name:shippingdetails.first_name,
        last_name:shippingdetails.last_name,
        name:shippingdetails.first_name +" "+shippingdetails.last_name,
        phone:shippingdetails.phone,
        zip:shippingdetails.pin_code
      }
  
    dispatch(UpdateSuborderData(`${process.env.REACT_APP_API_URL}/suborder/update/${id}`,
   newSuborder,toast,"Shipping Address"))
   closeShippingModal()
   props.setRender(!props.render)
  }

  

   

  return (
    <>
      <Button
        onClick={openShippingModal}
        color="blue"
        size={"sm"}
        _hover={{ bgColor: "transparent" }}
        bgColor={"transparent"}
      >
        Edit{" "}
      </Button>

      <Modal closeOnOverlayClick={false}
        isOpen={isOpenShippingModal}
        onClose={closeShippingModal}
        size="xl"
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader textAlign={"left"}> Edit Shipping Details </ModalHeader>
          <Divider size={1} my={1} borderBottomColor={"grey"} />
          <ModalCloseButton />
          <ModalBody>
            <FormControl mt="5px">
              <FormLabel>Country/region</FormLabel>
              <Input
                name="country"
                onChange={handleShippingDetailsEdit}
                placeholder="Enter your Cointry/Region"
                value={shippingdetails.country}
              />
            </FormControl>
            <Flex gap="10px" mt="10px">
              <FormControl>
                <FormLabel>First Name</FormLabel>
                <Input
                  name="first_name"
                  onChange={handleShippingDetailsEdit}
                  placeholder="Enter your First name"
                  value={shippingdetails.first_name}
                />
              </FormControl>
              <FormControl>
                <FormLabel>Last Name</FormLabel>
                <Input
                  name="last_name"
                  onChange={handleShippingDetailsEdit}
                  placeholder="Enter your last name"
                  value={shippingdetails.last_name}
                />
              </FormControl>
            </Flex>
            <FormControl mt="20px">
              <FormLabel>Company</FormLabel>
              <Input
                name="company"
                onChange={handleShippingDetailsEdit}
                placeholder="Enter your Company"
                value={shippingdetails.company}
              />
            </FormControl>
            <FormControl mt="20px">
              <FormLabel>Address</FormLabel>
              <Input
                name="address"
                onChange={handleShippingDetailsEdit}
                placeholder="Enter your Address"
                value={shippingdetails.address}
              />
            </FormControl>

            <Flex gap="10px" mt="20px">
              <FormControl>
                <FormLabel>City</FormLabel>
                <Input
                  name="city"
                  onChange={handleShippingDetailsEdit}
                  placeholder="Enter your city"
                  value={shippingdetails.city}
                />
              </FormControl>
              {/* <FormControl>
          <FormLabel>State</FormLabel>
          <Input  />
        </FormControl> */}
              <FormControl>
                <FormLabel>PIN Code</FormLabel>
                <Input
                  name="pin_code"
                  onChange={handleShippingDetailsEdit}
                  placeholder="Enter your Pin Code"
                  value={shippingdetails.pin_code}
                />
              </FormControl>
            </Flex>
            <FormControl>
              <FormLabel>Phone</FormLabel>
              <Input
                name="phone"
                onChange={handleShippingDetailsEdit}
                placeholder="Enter your Phone Number"
                value={shippingdetails.phone}
              />
            </FormControl>
          </ModalBody>

          <ModalFooter>
            <Button colorScheme="blue" mr={3} onClick={closeShippingModal}>
              Close
            </Button>
            <Button variant="ghost"  isDisabled={isSaveDisabled}
            onClick={handleShippingSaveApiHit}>Save</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default ShipModal;
