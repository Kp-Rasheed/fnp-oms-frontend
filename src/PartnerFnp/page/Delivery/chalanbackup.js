import { Box, Button, Flex, Heading, Image, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { CiCircleChevLeft, CiCircleChevRight } from "react-icons/ci";
import pdf_download from "../../../images/pdf_download.png";
import html2pdf from "html2pdf.js";
import './print.css';
import { useSelector } from "react-redux";
const VIewAllChallan = (props) => {
    const [totalPrice, setTotalPrice] = useState(0);
    const partnerDetail = useSelector(
        (state) => state.VendorReducer.singlevendor[0]?.partner
      );
     let data=[partnerDetail?.accepted_orders?.find((item)=>item._id===props.id)]
 
     // console.log(data,"data")

    function handlePrintOrder() {
        const element = document.getElementById("delivery-details"); // ID of the parent container for the DeliveryDetails component
    
        // Add CSS styles to make the printed version match the screen version
        const styles = `
          <style>
            /* Set the font size and other styles for printing */
            .print-container {
              font-size: 12px;
              color: #000; /* Text color */
            }
      
            /* Set margins and paddings for the content inside the A4 page */
            .print-container > div {
              margin: 0;
              padding: 0;
            }
            #delivery-details {
              height: 800px;
            }
            #button{
              height:30px;
              padding-bottom: 18px;
    
            }
            #qtyhead{
              margin-bottom:10px;
            }
          </style>
        `;
    
        const opt = {
          margin: 5,
          height:"80%",
          filename: "order_details.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 4 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        };
    
        // Create a PDF from the DeliveryDetails component
        const pdfElement = element.cloneNode(true); // Clone the original element
        pdfElement.classList.add("print-container"); // Add the print container class
        pdfElement.insertAdjacentHTML("afterbegin", styles); // Add the styles to the cloned element
    
        html2pdf().set(opt).from(pdfElement).save();
      };
      useEffect(() => {
        // console.log(data,"data")
        const calculatedPrice = data[0]?.line_items?.reduce(
          (accumulator, currentItem) => accumulator + Number(currentItem.price),
          0
        );
        setTotalPrice(calculatedPrice);
      }, [data?.line_items,data]);


  return (
    <Box width="90%" margin="auto">
      {/* ********************************     MAIN HEADING ********************************** */}
      {/* <Flex
        mb="20px"
        bg="#7C7F31"
        p="5px 20px 5px 20px"
        justifyContent={{
          base: "center",
          md: "space-between",
          lg: "space-between",
        }}
        color="white"
        alignItems="center"
        flexDirection={{ base: "column", md: "column", lg: "row" }}
      >
        <Text pt="13px" fontFamily="NexaText-Trial-Bold" fontSize="25px">
          Order Details
        </Text>
        <Flex justifyContent="space-between" gap="20px">
          <Flex
            gap="10px"
            fontSize="35px"
            alignItems="Center"
            fontFamily="NexaText-Trial-Heavy"
          >
            <CiCircleChevLeft role="button" />
            <CiCircleChevRight role="button" />
          </Flex>
          <Button
            variant="outline"
            border="2px solid white"
            borderRadius="20px"
            onClick={handlePrintOrder}
          >
            Print Order
          </Button>
          <Box>
            <img
              src={pdf_download}
              alt="fnp"
              margin="auto"
              height="30px"
              width="60px"
              role="button"
            />
          </Box>
        </Flex>
      </Flex> */}
      <Box id="delivery-details"  
       width="100%" mt="50px">
        {/* ********************************  MAIN  BOX  ********************************** */}
        <Flex
          width="96%"
          margin="auto"
          justifyContent="space-between"
          gap="20px"
          // flexDirection={{ base: "column", md: "row", lg: "row" }}
        >
          {/* ********************************  LEFT BOX ********************************** */}
          <Box
            bg="white"
            flex={3}
            overflow="hidden"
            border="1px solid #7C7F34"
            borderRadius="10px"
          >
            {/* ********************************  BOX HEADING ********************************** */}
            <Box
              p={2}
              bg="#E5E6BF"
              mb="30px"
              textAlign="center" // Center the content
              fontFamily="NexaText-Trial-Regular"
              color="#7C7F34"
            >
              <Heading as="h2" fontSize="30px">
                Thank you for your order
              </Heading>
              <Text
                color="#606060"
                fontFamily="NexaText-Trial-Heavy"
                fontSize="16px"
                mt="10px"
              >
                Now you can relax. We're working on getting your order to you
                ASAP!
              </Text>
              {/* <Box
    width="fit-content"
    p="3px 6px 0px 6px"
    margin="auto"
    opacity={1}
    borderRadius="6px"
    bg="#424242"
    
  >
    <Text
      textAlign="center"
      color="#E5E6BF"
      fontFamily="NexaText-Trial-Regular"
      fontSize="14px" 
    >
      Follow Your Delivery
    </Text>
  </Box> */}
            </Box>

            {/* ********************************  ORDER NUMBER ********************************** */}
            <Box
              fontFamily="NexaText-Trial-Heavy"
              pl="20px"
              mb="20px"
              mt="20px"
            >
              <Text color="#424242" opacity="1">
                Order No.{data[0]?.name}
              </Text>
              <Text color="#7C7F34" opacity={1}>
                Expected Delivery Time : {data[0]?.time_slot}
              </Text>
            </Box>

            {/* ********************************     QUANTITY & ITEM HEADING ********************************** */}
            <Flex
            id="qtyhead"
              bg="#E5E6BF"
              color="#7C7F34"
              justifyContent="space-between"
              opacity={1}
              p={2}
              fontFamily="NexaText-Trial-Heavy"
            >
              <Text pl="30px" flex={6}>
                Items
              </Text>
              <Text flex={2}>Qty.</Text>
              <Text pl="30px" pr="50px" textAlign="right" flex={1}>
                Price
              </Text>
            </Flex>

            {/* ********************************    ORDER DETAILS ********************************** */}
            {data[0]?.line_items.map((prod,i)=>(<div key={i}>
            <Flex fontFamily="NexaText-Trial-Heavy" mt="30px">
              <Text pl="30px" flex={6}>
                {prod.name}
              </Text>
              <Text flex={2}>{prod.quantity}</Text>
              <Text
                pl="30px"
                pr="50px"
                color="#7C7F34"
                textAlign="right"
                flex={1}
              >
                {prod.price}
              </Text>
            </Flex>
            <Box border="1px solid #B2B2B2" mt="10px"></Box>
            </div>))}


            {/* ******************************** TOTAL AMOUNT ********************************** */}
            <Flex
              p="0px 35px 0px 45px"
              fontFamily="NexaText-Trial-Heavy"
              mt="30px"
              textAlign="left"
              justifyContent="space-between" // Add this property to evenly space the elements
              alignItems="center" // Add this property to center the items vertically
            >
              <Text flex={3}>In Total</Text>
              <Text flex={2} textAlign="center">
                Qty.
              </Text>{" "}
              {/* Center the "Qty." text */}
              <Text flex={1} textAlign="right">
                {totalPrice}
              </Text>
            </Flex>

            {/* Delivery */}
            <Flex
              p="0px 35px 0px 45px"
              fontFamily="NexaText-Trial-Heavy"
              textAlign="left"
              justifyContent="space-between"
              alignItems="center"
            >
              <Text flex={3}>Delivery</Text>
              <Text flex={2} textAlign="center">
                Qty.
              </Text>{" "}
              {/* Center the "Qty." text */}
              <Text flex={1} textAlign="right">
                15.00
              </Text>
            </Flex>

            {/* Total Amount */}
            <Flex
              p="0px 35px 0px 45px"
              fontFamily="NexaText-Trial-Heavy"
              mb="50px"
              textAlign="left"
              justifyContent="space-between"
              alignItems="center"
            >
              <Text flex={3}>Total Amount</Text>
              <Text flex={2} textAlign="center">
                Qty.
              </Text>{" "}
              {/* Center the "Qty." text */}
              <Text
                flex={1}
                textAlign="right"
                color="#7C7F34"
                fontSize="20px" // Increase the font size for better visibility
              >
               {totalPrice+0}
              </Text>
            </Flex>
            <Box border="1px solid #B2B2B2" mt="10px" mb="30px"></Box>

            {/* ******************************** ORDER STATUS ********************************** */}
            <Flex
              mb="20px"
              flexDirection={{ base: "column", md: "row", lg: "row" }}
              alignItems="center" // Center the items horizontally on small screens
            >
              <Text
                textAlign={{ base: "center", md: "left", lg: "left" }}
                fontFamily="NexaText-Trial-Heavy"
                pl="10px"
                pt="3px"
                flex={{ base: "100%", md: "6", lg: "6" }}
              >
                Accept Payment for this Order
              </Text>
              <Flex mt={{ base: "10px", md: "0", lg: "0" }} margin="auto">
                <Button
              id="button"
                  fontSize={{ base: "12px", md: "16px", lg: "16px" }}
                 mr="20px"
                  border="2px solid #B2B2B2"
                  bg="gray.200"
                  color="gray.700"
                  borderRadius="20px"
                  style={{
                    height: '40px', // Adjust the height as needed for printing
                    '@media print': { // Apply this style only when printing
                      display: 'none', // Hide the button when printing
                    },
                  }}
                >
                  Paid Order
                </Button>

                {/* <Button
                  fontSize={{ base: "12px", md: "16px", lg: "16px" }}
                  variant="outline"
                  border="2px solid #B2B2B2"
                  p="2px 15px 2px 15px"
                  m="10px"
                  bg="#E5E6BF"
                  color="#7C7F31"
                  fontFamily="NexaText-Trial-Heavy"
                  borderRadius="20px"
                >
                  Processing
                </Button>

                <Button
                  fontSize={{ base: "12px", md: "16px", lg: "16px" }}
                  variant="outline"
                  border="2px solid #B2B2B2"
                  p="2px 15px 2px 15px"
                  m="10px"
                  bg="gray.200"
                  color="gray.700"
                  fontFamily="NexaText-Trial-Heavy"
                  borderRadius="20px"
                >
                  Cancel
                </Button> */}
              </Flex>
            </Flex>
          </Box>

          {/* ***************************     RIGHT BOX   ************************************ */}

          <Box
            flex={1}
            bg="white"
            borderRadius="10px"
            boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
          >
            <Text
              pt="25px"
              pl="10px"
              fontFamily="NexaText-Trial-Heavy"
              fontSize="25px"
            >
              {data[0]?.customer.first_name}
            </Text>
            <Flex p="0px 10px 0px 10px" justifyContent="space-between">
              <Text
                color="#424242"
                opacity={1}
                fontSize="18px"
                fontWeight="NexaText-Trial-Bold"
              >
                Riyadh
              </Text>
              <Text
                color="#7C7F34"
                opacity={1}
                fontFamily="NexaText-Trial-Heavy"
                fontSize="16px"
              >
                {data[0]?.line_items.length} orders
              </Text>
            </Flex>
            <Box border="1px solid #B2B2B2" mt="32px"></Box>

            <Flex
              justifyContent="space-between"
              mt="20px"
              mb="10px"
              p="0px 10px 0px 10px"
              fontFamily="NexaText-Trial-Heavy"
            >
              <Text fontSize="18px">DELIVERY ADDRESS</Text>
              {/* <Text fontSize="16px" color="#7C7F34">
                edit
              </Text> */}
            </Flex>
            <Box pl="10px" opacity={1}>
              <Text fontFamily="NexaText-Trial-Heavy" fontSize="17px">
                Mohd.Amir
              </Text>
              <Text color="gray.500" fontFamily="NexaText-Trial-Bold">
                {" "}
                AV, Querino de Fonseca
              </Text>
              <Text color="gray.500" fontFamily="NexaText-Trial-Bold">
                {" "}
                Andar 2 porta 1
              </Text>
              <Text color="gray.500" fontFamily="NexaText-Trial-Bold">
                Riyadh, 121041
              </Text>
              <Text color="gray.500" fontFamily="NexaText-Trial-Bold">
                {" "}
                Dubai
              </Text>
            </Box>
            <Box border="1px solid #B2B2B2" mt="35px" mb="20px"></Box>
            <Box p="0px 10px 0px 10px">
              <Text
                color="gray.500"
                fontFamily="NexaText-Trial-Bold"
                fontSize="18px"
                mb="10px"
              >
                             {data[0]?.customer.first_name}
              </Text>
              <Flex justifyContent="space-between">
                <Text color="gray.500" fontFamily="NexaText-Trial-Bold">
                  +3384898349
                </Text>
                {/* <Text
                  fontSize="16px"
                  fontFamily="NexaText-Trial-Heavy"
                  color="#7C7F34"
                >
                  edit
                </Text> */}
              </Flex>
            </Box>
            <Box border="1px solid #B2B2B2" mt="25px" mb="20px"></Box>

            <Box p="0px 10px 0px 10px">
              <Text fontFamily="NexaText-Trial-Bold" fontSize="18px">
                Delivery Method :
              </Text>
              <Text
                fontFamily="NexaText-Trial-Bold"
                color="gray.500"
                fontSize="18px"
                mb="10px"
              >
                Home Delivery
              </Text>
              <Text fontFamily="NexaText-Trial-Bold" fontSize="18px">
                Total Weight :
              </Text>
              <Text
                fontFamily="NexaText-Trial-Bold"
                color="gray.500"
                fontSize="18px"
                mb="10px"
              >
                2 Kg
              </Text>
            </Box>
          </Box>
        </Flex>
      </Box>
      {/* ***************************     FOOTER BOX   ************************************ */}
      {/* <Flex
        bg="white"
        p="10px 20px 10px 20px"
        justifyContent="space-between"
        color="white"
        width="96%"
        margin="auto"
        mt="20px"
        borderRadius="8px"
      >
        <Button
          variant="outline"
          alignItems="center"
          border="2px solid #B2B2B2"
          fontFamily="NexaText-Trial-Heavy"
          bg="gray.200"
          color="black"
          borderRadius="20px"
        >
          Delete
        </Button>
        <Flex justifyContent="space-between">
          <Flex
            gap="10px"
            fontSize="35px"
            alignItems="Center"
            fontFamily="NexaText-Trial-Heavy"
            color="gray.500"
          >
            <CiCircleChevLeft role="button" />
            <CiCircleChevRight role="button" />
          </Flex>
          <Button
            variant="outline"
            border="2px solid #B2B2B2"
            fontFamily="NexaText-Trial-Heavy"
            bg="gray.200"
            color="black"
            borderRadius="20px"
            alignItems="center"
          >
            Print Order
          </Button>
        </Flex>
      </Flex> */}
    </Box>
  )
}

export default VIewAllChallan