import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import {
  Box,
  Heading,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Flex,
  Button,
  Spinner,
  Input,
  IconButton,
  useToast,
  Checkbox,
  InputGroup,
  InputLeftElement,
  setOrderSearch
} from "@chakra-ui/react";
import "./Date.css";

import { getFilteredSubOrderData } from "../../../redux/Admin/AppReducer/orders/action";
import { useLocation, useNavigate } from "react-router-dom";
import { CloseIcon, SearchIcon } from "@chakra-ui/icons";
import { BsFillCalendarDateFill } from "react-icons/bs";
import { FcSearch } from "react-icons/fc";
import email_icon from "../../../images/icons/email.png";
import download_icon from "../../../images/icons/download.png";
import print_challan_icon from "../../../images/icons/printer.png";

const AllSuborder = () => {
  const { pathname } = useLocation();
  const datePick = useRef(null);
  const toast = useToast();
  let fil = pathname.split("/").splice(-1);
  const [orderstatus, setOrderStatus] = useState(fil[0]);
  const [searchbutton, setSearchButton] = useState(true);
  const [page, setPage] = useState(1);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLoading = useSelector((state) => state.OrderReducer.isloading);
  const suborder = useSelector((state) => state.OrderReducer.order);
  const [orderSearch, setOrderSearch] = useState("");
  let arr_of_button = [
    "All",
    "Allocated",
    "Accepted",
    "Rejected",
    "Fulfilled",
    "Attempted",
    "Out_for_delivery",
    "Conflicted",
    "Cancelled",
  ];
  console.log(suborder, "d");

  function filterSuborder() {
    dispatch(
      getFilteredSubOrderData(
        // `${process.env.REACT_APP_API_URL}/order/${orderstatus}?page=${page}`,
        `${process.env.REACT_APP_API_URL}/suborder/${orderstatus}?page=1`,
        toast,
        navigate
      )
    );
  }

  function handlePageChange(num) {
    setPage((pre) => pre + num);
  }

  // ****************************   FOR FILTERING THE SUBORDER *********************************
  const [selectedDataForFilter, setSelectedDataForFilter] = useState({
    filter: true,
    filterdata: null,
  });

  async function FilterSuborderDate(e) {
    let data = {
      filter: true,
      filterdata: e.target.value,
    };
    setSelectedDataForFilter(data);
  }

  function FilterSuborderName(e) {
    let data = {
      filter: true,
      filterdata: `#${e.target.value}`,
    };
    setSelectedDataForFilter(data);
  }

  function FilterSuborderHitAPi() {
    dispatch(
      getFilteredSubOrderData(
        `${process.env.REACT_APP_API_URL}/suborder/${orderstatus}?page=${page}`,
        toast,
        navigate,
        selectedDataForFilter
      )
    );
  }

  function processString(inputString) {
    var processedString = inputString.toUpperCase().replace(/_/g, " ");
    return processedString;
  }

  useEffect(() => {
    setPage(1);
    filterSuborder();
  }, [orderstatus]);

  useEffect(() => {
    if (searchbutton) {
      filterSuborder();
    }
  }, [searchbutton]);

  // ******************  CONVERT DD-MM-YY in DD/MM/YY FORMAT ***************

  function formatDate(inputDate) {
    if (!inputDate) return;
    const dateParts = inputDate?.split("-");

    if (dateParts?.length === 3) {
      if (dateParts[0].length === 4) {
        return `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
      } else {
        return `${dateParts[0]}/${dateParts[1]}/${dateParts[2]}`;
      }
    }
  }

  useEffect(() => {
    filterSuborder();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);
  return (
    <>
      {isLoading ? (
        <Spinner
          mt="30px"
          thickness="4px"
          speed="0.65s"
          emptyColor="gray.200"
          color="blue.500"
          size="xl"
        />
      ) : (
        <Box width="100%">
          {/* <Flex justifyContent="space-between" alignItems="center">
            <Heading as="h4" size="lg" fontWeight="medium">
              {processString(orderstatus)} ORDERS
            </Heading>
            <Flex mt="10px" gap="10px" justifyContent="flex-end">
              <Button
                bg="black"
                color="white"
                isDisabled={page === 1}
                onClick={() => handlePageChange(-1)}
              >
                previous Page
              </Button>
              <Box
                height="40px"
                pt="7px"
                width="40px"
                bg="black"
                borderRadius="10px"
                color="white"
              >
                <Text fontWeight="bold">{page}</Text>
              </Box>
              <Button
                bg="black"
                color="white"
                isDisabled={suborder.length < 25}
                onClick={() => handlePageChange(1)}
              >
                Next Page
              </Button>
            </Flex>
          </Flex> */}
          <Flex
            backgroundColor="#fff"
            padding="20px"
            gap="10px"
            border="1px #ccc solid"
            borderRadius="10px"
            fontSize={{ base: "12px", md: "16px", lg: "26px" }}
          >
            {arr_of_button.map((item, i) => (
              <Button
                key={i}
                colorScheme="teal"
                variant={
                  orderstatus === item.toLocaleLowerCase() ? "solid" : "ghost"
                }
                fontSize={{ base: "12px", md: "16px", lg: "16px" }}
                onClick={(e) => {
                  navigate(`/admin/order/order/${item.toLocaleLowerCase()}`);
                  setOrderStatus(item.toLocaleLowerCase());
                }}
              >
                {item.replaceAll("_", " ")}
              </Button>
            ))}
          </Flex>
          <div>
            <Flex paddingTop="15px" paddingBottom="15px">
              <Box paddingRight="10px">
                <Flex
                  alignItems="left"
                  gap={{ base: "5px", md: "10px" }}
                  p={{ base: "5px", md: "12px" }}
                  border="1px #ccc solid"
                  borderRadius={{ base: "5px", md: "10px" }}
                  bg="#fff"
                >
                  <Checkbox
                    bg="white"
                    size="lg"
                    height="fit-content"                   
                  />
                  <Text
                    fontSize={{ base: "12px", md: "16px" }}
                    whiteSpace="nowrap"
                  >
                    Select All
                  </Text>
                </Flex>
              </Box>
              <Box paddingRight="10px">
                <Flex
                  alignItems="left"
                  gap={{ base: "5px", md: "10px" }}
                  p={{ base: "5px", md: "12px" }}
                  border="1px #ccc solid"
                  borderRadius={{ base: "5px", md: "10px" }}
                  bg="#fff"
                >
                  <img
                    src={email_icon}
                    alt="fnp"
                    paddingRight="8px"
                  />
                  <Text
                    fontSize={{ base: "12px", md: "16px" }}
                    whiteSpace="nowrap"
                  >
                    Send Email
                  </Text>
                </Flex>
              </Box>
              <Box paddingRight="10px">
                <Flex
                  alignItems="left"
                  gap={{ base: "5px", md: "10px" }}
                  p={{ base: "5px", md: "12px" }}
                  border="1px #ccc solid"
                  borderRadius={{ base: "5px", md: "10px" }}
                  bg="#fff"
                >
                  <img
                    src={download_icon}
                    alt="fnp"
                    paddingRight="8px"
                  />
                  <Text
                    fontSize={{ base: "12px", md: "16px" }}
                    whiteSpace="nowrap"
                  >
                    Download CSV
                  </Text>
                </Flex>
              </Box>
              <Box paddingRight="10px">
                <Flex
                  alignItems="left"
                  gap={{ base: "5px", md: "10px" }}
                  p={{ base: "5px", md: "12px" }}
                  border="1px #ccc solid"
                  borderRadius={{ base: "5px", md: "10px" }}
                  bg="#fff"
                >
                  <img
                    src={print_challan_icon}
                    alt="fnp"
                    paddingRight="8px"
                  />
                  <Text
                    fontSize={{ base: "12px", md: "16px" }}
                    whiteSpace="nowrap"
                  >
                    Print Challan
                  </Text>
                </Flex>
              </Box>
              <Box>
              <Flex justifyContent={{ base: "flex-start", md: "flex-end" }} gap="20px" ml="10px">
            <InputGroup>
            <InputLeftElement pointerEvents="none">
              <SearchIcon color='gray.300' mt={{ base: "0", md: "3" }} />
            </InputLeftElement>
            <Input
              placeholder="Search order name"
              onChange={(e) => setOrderSearch(e.target.value)}
              width={{ base: "160px", md: "200px" }}
              height={{ base: "35px", md: "48px" }}
              bg="white"
              flex="flexEnd"
              border="1px #ccc solid"
              borderRadius={{ base: "5px", md: "10px" }}
              fontSize={{ base: "12px", md: "16px" }}
            />
            </InputGroup>            
          </Flex>
              </Box>
            </Flex>
          </div>

          <div
            style={{
              borderRadius: "7px",
              boxShadow:
                "rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
              backgroundColor: "white",
            }}
          >
            <Flex justifyContent="space-between">
              {searchbutton ? (
                <Flex
                  justifyContent="space-between"
                  p={{ base: "1", md: "1", lg: "2" }}
                >
                  {/* <Flex gap="10px" fontSize={{ base: "12px", md: "16px", lg: "26px" }}>
             
                  <Button
                    colorScheme="teal"
                    variant={orderstatus === "all" ? "solid" : "ghost"}
                    fontSize={{ base: "12px", md: "16px", lg: "16px" }}
                    onClick={(e) => {
                      navigate(`/admin/order/suborder/${"all"}`)
                      setOrderStatus("all")
                      console.log(e.target.innerHTML.toLowerCase())
                    }}
                  >
                    All
                  </Button>
                  <Button
                    colorScheme="teal"
                    variant={orderstatus === "accepted" ? "solid" : "ghost"}
                    fontSize={{ base: "12px", md: "16px", lg: "16px" }}
                    onClick={() => {
                      navigate(`/admin/order/suborder/${"accepted"}`)
                      setOrderStatus("accepted")
                    }}
                  >
                    Accepted
                  </Button>
                  <Button
                    colorScheme="teal"
                    variant={orderstatus === "allocated" ? "solid" : "ghost"}
                    fontSize={{ base: "10px", md: "16px", lg: "16px" }}
                    onClick={() => {
                      navigate(`/admin/order/suborder/${"allocated"}`)
                      setOrderStatus("allocated")
                    }}
                  >
                    Allocated
                  </Button>
                  <Button
                    colorScheme="teal"
                    variant={orderstatus === "rejected" ? "solid" : "ghost"}
                    fontSize={{ base: "12px", md: "16px", lg: "16px" }}
                    onClick={() => {
                      navigate(`/admin/order/suborder/${"rejected"}`)
                      setOrderStatus("rejected")
                    }}
                  >
                    Rejected
                  </Button>
                  <Button
                    colorScheme="teal"
                    variant={orderstatus === "fulfilled" ? "solid" : "ghost"}
                    fontSize={{ base: "12px", md: "16px", lg: "16px" }}
                    onClick={() => {
                      navigate(`/admin/order/suborder/${"fulfilled"}`)
                      setOrderStatus("fulfilled")
                    }}
                  >
                    Fulfilled
                  </Button>
                  <Button
                    colorScheme="teal"
                    variant={orderstatus === "attempted" ? "solid" : "ghost"}
                    fontSize={{ base: "10px", md: "16px", lg: "16px" }}
                    onClick={() => {
                      navigate(`/admin/order/suborder/${"attempted"}`)
                      setOrderStatus("attempted")
                    }}
                  >
                    Attempted
                  </Button>
                  <Button
                    colorScheme="teal"
                    variant={orderstatus === "out_for_delivery" ? "solid" : "ghost"}
                    fontSize={{ base: "10px", md: "16px", lg: "16px" }}
                    onClick={(e) => {
                      navigate(`/admin/order/suborder/${"out_for_delivery"}`)
                      setOrderStatus("out_for_delivery")
                      console.log(e.target.innerHTML)
                    }}
                  >
                    Out For Delivery
                  </Button>
                  <Button
                    colorScheme="teal"
                    variant={orderstatus === "conflicted" ? "solid" : "ghost"}
                    fontSize={{ base: "10px", md: "16px", lg: "16px" }}
                    onClick={() => {
                      navigate(`/admin/order/suborder/${"conflicted"}`)
                      setOrderStatus("conflicted")
                    }}
                  >
                    Conflicted
                  </Button>
                  <Button
                    colorScheme="teal"
                    variant={orderstatus === "Cancelled" ? "solid" : "ghost"}
                    fontSize={{ base: "10px", md: "16px", lg: "16px" }}
                    onClick={() => {
                      navigate(`/admin/order/suborder/${"Cancelled"}`)
                      setOrderStatus("Cancelled")
                    }}
                  >
                    Cancelled
                  </Button>
                </Flex> */}
                </Flex>
              ) : (
                <Box></Box>
              )}
              {/* *******************   FILTER BUTTON ************************ */}
              {/* <Flex
                margin="5px 5px 0px 0px"
                justifyContent="space-between"
                fontSize={{ base: "12px", md: "16px", lg: "26px" }}
              >
                <Flex gap="10px">
                  {searchbutton ? null : (
                    <Flex alignItems="center" gap="10px">
                      <Button onClick={FilterSuborderHitAPi}>
                        <FcSearch fontSize="26px" />
                      </Button>
                      <Flex gap="10px">
                        <Button>
                          <label for="#78342345" style={{ fontSize: "26px" }}>
                            <BsFillCalendarDateFill />
                          </label>
                          <input
                            type="date"
                            pattern="\d{2}-\d{2}-\d{4}"
                            id="#78342345"
                            class="datepicker"
                            onChange={(e) => FilterSuborderDate(e)}
                            name="datepicker"
                          />
                          <input
                            type="date"
                            style={{ display: "none" }}
                            ref={datePick}
                          />
                        </Button>
                        <Input
                          placeholder="search By order Name"
                          onChange={(e) => FilterSuborderName(e)}
                        />
                      </Flex>
                    </Flex>
                  )}
                  <IconButton
                    onClick={() => {
                      setSearchButton(!searchbutton);
                    }}
                    colorScheme={searchbutton ? "blue" : "red"}
                    aria-label="Search database"
                    icon={searchbutton ? <SearchIcon /> : <CloseIcon />}
                  />
                </Flex>
              </Flex> */}
            </Flex>

            {suborder.length > 0 ? (
              <TableContainer mt="-20px">
                <Table variant="simple">
                  <Thead backgroundColor="#f6f6fb">
                    <Tr mt="-20px">
                      <Th p="0px 0px 0px 5px">
                       &nbsp;
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="50px"
                          whiteSpace="normal"
                          
                        >
                          Order <br/>No.
                        </Text>
                      </Th>
                      {/* <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          width="90px"
                          whiteSpace="normal"
                        >
                          created at
                        </Text>
                      </Th> */}
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="88px"
                          whiteSpace="normal"
                        >
                          DELIVERY <br/>DATE
                        </Text>
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="80px"
                          whiteSpace="normal"
                        >
                          TIME <br/>SLOT
                        </Text>
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          width="120px"
                          whiteSpace="normal"
                        >
                          Customer <br/>Name
                        </Text>
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="100px"
                          whiteSpace="normal"
                        >
                          Phone <br/>No.
                        </Text>
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="60px"
                          whiteSpace="normal"
                        >
                          Delivery <br/>City
                        </Text>
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="50px"
                          whiteSpace="normal"
                        >
                          No of <br/>ITEMS
                        </Text>{" "}
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="80px"
                          whiteSpace="normal"
                        >
                          Order <br/>Amount
                        </Text>
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="80px"
                          whiteSpace="normal"
                        >
                          Payment <br/>Status
                        </Text>
                      </Th>
                      {/* <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          width="80px"
                          whiteSpace="normal"
                        >
                          Product <br/>Name
                        </Text>
                      </Th> */}
                      {/* <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          width="80px"
                          whiteSpace="normal"
                        >
                          Category
                        </Text>
                      </Th> */}
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="80px"
                          whiteSpace="normal"
                        >
                          Vendor <br/>allocated
                        </Text>
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text fontSize="11px"
                          fontWeight="700"
                          textAlign="center">
                          ORDER <br/>STATUS
                          </Text>
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="11px"
                          fontWeight="700"
                          textAlign="center"
                          // width="80px"
                          whiteSpace="normal"
                        >
                         Allocated <br/>Driver
                        </Text>
                      </Th>
                      <Th pl="0px" paddingInlineEnd="2px">
                        <Text
                          fontSize="12px"
                          fontWeight="700"
                          textAlign="center"                          
                          whiteSpace="normal"
                          width="100px"
                        >
                          Delivery <br/>Status
                        </Text>
                      </Th>
                      
                      
                    </Tr>
                  </Thead>
                  <Tbody>
                    {suborder?.map((item, i) => {
                      {
                        /* console.log("item", item.shipping_address.first_name); */
                      }
                      return (
                        <Tr
                          key={i}
                          _hover={{ cursor: "pointer" }}
                          onClick={() =>
                            navigate(
                              `/admin/order/suborder/${orderstatus}/${item.suborder_id}`
                            )
                          }
                          width="100%"
                        >
                          <Td
                            width="40px"
                            p="10px 2px 10px 15px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            <Checkbox
                              bg="white"
                              size="md"
                              height="fit-content"
                            />
                          </Td>
                          <Td
                            width="50px"
                            fontSize="12px"
                            fontWeight="600"
                            textAlign="center"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item?.name}
                          </Td>
                          {/* <Td
                          width="80px"
                          fontSize="12px"
                          fontWeight="600"
                          textAlign="center"
                          p="10px 2px 10px 2px"
                          whiteSpace="normal"
                        >
                          {new Date(
                            item.created_at?.split("T")[0]
                          )?.toLocaleDateString("en-GB")}
                        </Td> */}
                          <Td
                            width="80px"
                            fontSize="12px"
                            textAlign="center"
                            fontWeight="600"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {formatDate(item?.to_be_shipped_on)}
                          </Td>
                          <Td
                            width="150px"
                            fontSize="12px"
                            fontWeight="600"
                            textAlign="center"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item?.time_slot}
                          </Td>
                          <Td
                            width="80px"
                            fontSize="12px"
                            textAlign="center"
                            fontWeight="600"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item.shipping_address.first_name}{" "}
                            {item.shipping_address.last_name}
                          </Td>
                          <Td
                            width="130px"
                            fontSize="12px"
                            textAlign="center"
                            fontWeight="600"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item.sender_phone}
                          </Td>
                          <Td
                            width="80px"
                            fontSize="12px"
                            textAlign="center"
                            fontWeight="600"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item.shipping_address.city}
                          </Td>
                          <Td
                            width="50px"
                            fontSize="12px"
                            fontWeight="600"
                            textAlign="center"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item?.line_items?.length}
                          </Td>
                          <Td
                            width="80px"
                            fontSize="12px"
                            fontWeight="600"
                            textAlign="center"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            
                            {item?.line_items?.[0]?.price}
                            
                          </Td>
                          <Td
                            width="80px"
                            fontSize="12px"
                            fontWeight="600"
                            textAlign="center"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item?.payment_gateway_names.includes('MyFatoorah') ? 'Paid' : 'COD'}
                          </Td>
                          {/* <Td
                          width="80px"
                          fontSize="12px"
                          fontWeight="600"
                          textAlign="center"
                          p="10px 2px 10px 2px"
                          whiteSpace="normal"
                        >
                          {item?.line_items?.[0]?.name}
                        </Td> */}
                          {/* <Td
                            width="80px"
                            fontSize="12px"
                            fontWeight="600"
                            textAlign="center"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            Category
                          </Td> */}
                          <Td
                            width="200px"
                            fontSize="12px"
                            fontWeight="600"
                            textAlign="center"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item?.allocated_vendor_name ? item.allocated_vendor_name : "Not  allocated"}
                          </Td>
                          <Td
                            width="160px"
                            fontSize="12px"
                            textAlign="center"
                            fontWeight="600"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item?.status ? item.status : "null"}
                          </Td>
                          <Td
                            width="200px"
                            fontSize="12px"
                            fontWeight="600"
                            textAlign="center"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                            {item?.allocated_driver_name ? item?.allocated_driver_name : "Not allocated"}
                          </Td>
                          <Td
                            width="80px"
                            fontSize="12px"
                            fontWeight="600"
                            textAlign="center"
                            p="10px 2px 10px 2px"
                            whiteSpace="normal"
                            wordBreak="break-word"
                          >
                           {item?.allocated_driver_status ? item?.allocated_driver_status : "Not  allocated"}
                          </Td>
                          
                          
                        </Tr>
                      );
                    })}
                  </Tbody>
                </Table>
              </TableContainer>
            ) : (
              <Flex justifyContent="center" mt="50px" paddingBottom="50px">
                <Text color="red" fontSize="20px" fontWeight="semibold">
                  No Data Available on this Page
                </Text>
              </Flex>
            )}
          </div>
          <Flex mt="10px" gap="10px" justifyContent="flex-end">
            <Button
              bg="black"
              color="white"
              isDisabled={page === 1}
              onClick={() => handlePageChange(-1)}
            >
              previous Page
            </Button>
            <Box
              height="40px"
              pt="7px"
              width="40px"
              bg="black"
              borderRadius="10px"
              color="white"
            >
              <Text fontWeight="bold">{page}</Text>
            </Box>
            <Button
              bg="black"
              color="white"
              isDisabled={suborder.length < 25}
              onClick={() => handlePageChange(1)}
            >
              Next Page
            </Button>
          </Flex>
        </Box>
      )}
    </>
  );
};

export default AllSuborder;
