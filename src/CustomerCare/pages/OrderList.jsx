import React, { useEffect, useState, useRef } from "react";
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
  InputGroup,
  Badge,
  useToast,
} from "@chakra-ui/react";
// import "./Date.css";
import { useLocation, useNavigate } from "react-router-dom";
import { SearchIcon } from "@chakra-ui/icons";
import axios from "axios";
import FilterModal from "../Components/FilterModal";
import ExcelDownloadModal from "../Components/ExcelDownloadModal";

const OrderList = () => {
  const [abandonedOrders, setAbandonedOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(20);
  const [totalPages, setTotalPages] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState({});
  const [searchValue, setSearchValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [downloadData, setDownloadData] = useState({});

  const useQuery = () => {
    return new URLSearchParams(useLocation().search);
  };

  const navigate = useNavigate();
  const toast = useToast();

  const query = useQuery();
  const status = query.get("status");
  const lead_status = query.get("lead_status");

  let heading = "Abandoned Carts";

  if (status === "PNI") {
    heading = "Payment not Initiated (PNI)";
  } else if (status === "PNC") {
    heading = "Payment not Confirmed (PNC)";
  }

  const getAllAbandonedOrders = async () => {
    setIsLoading(true);
    try {
      const data = {
        page: currentPage,
        status,
        lead_status,
        search: searchValue,
        filters: filters,
      };

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/abandoned/abandoned-checkouts`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${JSON.parse(
              sessionStorage.getItem("customerCareToken")
            )}`,
          },
        }
      );

      setAbandonedOrders(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
    }
  };

  const downloadCSVData = async () => {
    if (downloadData) {
      if (downloadData.startDate && downloadData.endDate) {
        window.open(
          `${process.env.REACT_APP_API_URL}/abandoned/download/csv?startDate=${downloadData.startDate}&endDate=${downloadData.endDate}&status=${status}&lead_status=${lead_status}`,
          "_blank"
        );
      } else {
        toast({
          title: "Validation error",
          description: "Both start date and end date is required.",
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
      }
    }
  };

  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false; // Set to false after the first render
      return; // Skip first execution
    }
    downloadCSVData();
  }, [downloadData]);

  useEffect(() => {
    if (filtersRestored) {
      getAllAbandonedOrders();
    }
  }, [lead_status, status, searchValue, filters, currentPage]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      setSearchValue(searchTerm);
      setCurrentPage(1);
    }, 500);

    return () => clearTimeout(delayDebounceFn); // Cleanup the timeout
  }, [searchTerm, setSearchValue, setCurrentPage]);

  let arr_of_button = ["All", "Unrecovered", "Recovered", "Disposed"];

  let arr_of_headings = [
    {
      name: "Date",
      style: {
        // width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "20px",
      },
    },
    {
      name: "Abandoned ID",
      style: {
        // width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "20px",
      },
    },

    {
      name: "First Name",
      style: {
        // width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "20px",
      },
    },
    {
      name: "Last Name",
      style: {
        // width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "20px",
      },
    },

    {
      name: "Email",
      style: {
        // width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "20px",
      },
    },
    {
      name: "Checkout Status",
      style: {
        // width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "20px",
      },
    },
    {
      name: "Total Price",
      style: {
        // width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "20px",
      },
    },
  ];

  function handlePageChange(num) {
    setCurrentPage((pre) => pre + num);
  }

  useEffect(() => {
    setCurrentPage(1);
    // filterSuborder();
  }, [lead_status, status]);

  useEffect(() => {
    // filterSuborder();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const location = useLocation();
  const [filtersRestored, setFiltersRestored] = useState(false);

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);

    const startPrice = searchParams.get("startPrice");
    const endPrice = searchParams.get("endPrice");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    const restoredFilters = {};

    if (startPrice !== null && endPrice !== null) {
      restoredFilters.startPrice = Number(startPrice);
      restoredFilters.endPrice = Number(endPrice);
    }

    if (startDate) restoredFilters.startDate = startDate;
    if (endDate) restoredFilters.endDate = endDate;

    setFilters(restoredFilters);
    setFiltersRestored(true);
  }, [location.search]);

  return (
    <>
      <Box width="100%">
        <Flex justifyContent="space-between" alignItems="center">
          <Heading as="h4" size="lg" fontWeight="medium">
            {heading}
          </Heading>
          <Flex mt="10px" gap="10px" justifyContent="flex-end">
            <Button
              bg="black"
              color="white"
              isDisabled={currentPage === 1}
              onClick={() => handlePageChange(-1)}
            >
              Previous Page
            </Button>
            <Box
              height="40px"
              pt="7px"
              width="40px"
              bg="black"
              borderRadius="10px"
              color="white"
            >
              <Text fontWeight="bold">{currentPage}</Text>
            </Box>
            <Button
              bg="black"
              color="white"
              isDisabled={abandonedOrders.length < 25}
              onClick={() => handlePageChange(1)}
            >
              Next Page
            </Button>
          </Flex>
        </Flex>

        <br />
        <Flex
          borderRadius="7px"
          backgroundColor="white"
          boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
          justifyContent="space-between"
        >
          {/* {searchbutton ? ( */}
          <Flex
            justifyContent="space-between"
            p={{ base: "1", md: "1", lg: "2" }}
          >
            <Flex gap="10px" fontSize="10px">
              {arr_of_button.map((item, i) => (
                <Button
                  key={i}
                  colorScheme="teal"
                  variant={
                    lead_status === item.toLocaleLowerCase() ? "solid" : "ghost"
                  }
                  fontSize="12px"
                  onClick={(e) => {
                    navigate(
                      `/customer-care/abandoned-orders?status=${status}&lead_status=${item.toLocaleLowerCase()}`
                    );
                  }}
                >
                  {item.replaceAll("_", " ")}
                </Button>
              ))}
            </Flex>
          </Flex>

          {/* *******************   FILTER BUTTON ************************ */}
          <Flex
            margin="5px 5px 5px 0px"
            justifyContent="space-between"
            fontSize={{ base: "12px", md: "16px", lg: "26px" }}
          ></Flex>
        </Flex>
        <br />

        <Flex justifyContent="space-between" fontSize="12px">
          <Box
            p="0px 10px 0px 10px"
            backgroundColor="white"
            boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
            justifyContent="space-between"
            position="relative" // Ensure the input takes full space within the Box
            width="500px"
          >
            <InputGroup>
              <SearchIcon color="gray.300" h={10} fontSize="30px" />
              <Input
                placeholder="Search Data"
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  border: "0px solid white", // Remove the border
                  width: "100%", // Make the input fill the entire Box horizontally
                  padding: "0", // Remove any default padding
                  margin: "0", // Remove any default margin
                  outline: "none",
                }}
              />
            </InputGroup>
          </Box>
          <Flex direction="column">
            <Flex
              width="200px"
              height="100%"
              p="0px 10px 0px 10px"
              backgroundColor="white"
              boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
              justifyContent="center"
              alignItems="center"
              alignContent="center"
              // onClick={() => {
              //   setShowCalander(true);
              // }}
              _hover={{ cursor: "pointer" }}
              gap="10px"
            >
              <ExcelDownloadModal
                downloadData={downloadData}
                setDownloadData={setDownloadData}
              />
            </Flex>
          </Flex>

          {/* filter */}
          <Flex
            width="140px"
            p="0px 10px 0px 10px"
            backgroundColor="white"
            boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
            justifyContent="center"
            alignItems="center"
            alignContent="center"
            _hover={{ cursor: "pointer" }}
            gap="10px"
          >
            <FilterModal filters={filters} setFilters={setFilters} />
          </Flex>
        </Flex>

        {/* {showcalander && (
          <AllsuborderDatepicker
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            isOpen={showcalander}
            onClose={closeOpenCalander}
            arrofdates={arrofdates}
            setArrayofDates={setArrayofDates}
            status={orderstatus}
          />
        )} */}
        <br />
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
          <div
            style={{
              borderRadius: "7px",
              boxShadow:
                "rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
              backgroundColor: "white",
            }}
          >
            <hr />
            <br />
            {abandonedOrders.length > 0 ? (
              <TableContainer>
                <Table variant="simple">
                  <Thead bg="gray.100">
                    <Tr bg="gray.100">
                      {arr_of_headings.map((name) => {
                        return (
                          <Th>
                            <Text>{name.name}</Text>
                          </Th>
                        );
                      })}
                    </Tr>
                  </Thead>
                  <Tbody>
                    {abandonedOrders?.map((item, i) => (
                      <Tr
                        key={i}
                        _hover={{ cursor: "pointer" }}
                        onClick={() =>
                          navigate(
                            `/customer-care/abandoned-orders/${item._id}`
                          )
                        }
                        width="100%"
                      >
                        <Td
                        // width="50px"
                        >
                          {/* {new Date(item?.abandoned_checkout_createdAt).toDateString()} */}
                          {item?.abandoned_checkout_createdAt.split("T")[0]}
                        </Td>
                        <Td
                        // width="50px"
                        >
                          {item?.abandoned_id}
                        </Td>
                        <Td
                        // width="50px"
                        >
                          {item?.customer_details.first_name}
                        </Td>
                        <Td
                        // width="50px"
                        >
                          {item?.customer_details.last_name}
                        </Td>
                        <Td
                        // width="50px"
                        >
                          {item?.customer_details.email}
                        </Td>
                        <Td
                        // width="50px"
                        >
                          <Badge
                            colorScheme={
                              item?.lead_status === "unrecovered"
                                ? "gray"
                                : item?.lead_status === "recovered"
                                ? "green"
                                : item?.lead_status === "disposed"
                                ? "red"
                                : "gray"
                            }
                          >
                            {item?.lead_status || "Unrecovered"}
                          </Badge>
                        </Td>
                        <Td
                        // width="50px"
                        >
                          {item?.payment_details.total_price}
                        </Td>

                        {/* <Td
                          width="60px"
                          p="0px"
                          pl="4px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                          onMouseEnter={() => handleMouseEnteronProd(i)}
                          onMouseLeave={handleMouseLeaveonProd}
                        >
                          <Popover
                            key={i}
                            isOpen={hoveredProd === i}
                            onClose={() => setHoveredProd(null)}
                            placement="right"
                          >
                            <PopoverTrigger>
                              <Box
                                onMouseEnter={() => handleMouseEnteronProd(i)}
                                onMouseLeave={handleMouseLeaveonProd}
                                cursor="pointer"
                              >
                                {truncateString(item.line_items[0]?.name, 10)}
                              </Box>
                            </PopoverTrigger>
                            <PopoverContent
                              onMouseEnter={() => handleMouseEnteronProd(i)}
                              onMouseLeave={handleMouseLeaveonProd}
                              width="fit-content"
                            >
                              <PopoverBody>
                                <Flex p="5px" gap="10px" direction="column">
                                  {item.line_items.map((prod) => (
                                    <Flex
                                      direction="column"
                                      justifyContent="center"
                                    >
                                      <Text
                                        fontSize="16px"
                                        fontWeight="semibold"
                                        textAlign="left"
                                      >
                                        {prod.name}
                                      </Text>
                                      <Text
                                        fontSize="14px"
                                        fontWeight="semibold"
                                        textAlign="left"
                                      >
                                        {prod.sku}
                                      </Text>
                                    </Flex>
                                  ))}
                                </Flex>
                              </PopoverBody>
                            </PopoverContent>
                          </Popover>
                        </Td> */}
                      </Tr>
                    ))}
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
        )}
        <Flex mt="10px" gap="10px" justifyContent="flex-end">
          <Button
            bg="black"
            color="white"
            isDisabled={currentPage === 1}
            onClick={() => handlePageChange(-1)}
          >
            Previous Page
          </Button>
          <Box
            height="40px"
            pt="7px"
            width="40px"
            bg="black"
            borderRadius="10px"
            color="white"
          >
            <Text fontWeight="bold">{currentPage}</Text>
          </Box>
          <Button
            bg="black"
            color="white"
            isDisabled={abandonedOrders.length < 25}
            onClick={() => handlePageChange(1)}
          >
            Next Page
          </Button>
        </Flex>
      </Box>
    </>
  );
};

export default OrderList;
