import { CloseIcon, SearchIcon } from "@chakra-ui/icons";
import {
  Box,
  Flex,
  Heading,
  Button,
  IconButton,
  Checkbox,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  useToast,
  Spinner,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import Search from "../../../Fucntions/search/Search";
import { FcDownload } from "react-icons/fc";
import axios from "axios";
import { saveAs } from "file-saver";
import csvtojson from "csvtojson";
import { utils as XLSXUtils, write as writeToBuffer } from "xlsx";
import { setToast } from "../../../Fucntions/Toastfunction";

const CustomerCareList = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const [searchbutton, setSearchButton] = useState(true);
  const [page, setPage] = useState(1);
  const [ccPersons, setCCPersons] = useState([]);

  let [loader, setLoader] = useState(false);

  const getAllList = async () => {
    try {
      setLoader(true)
      const allData = await axios.get(
        `${process.env.REACT_APP_API_URL}/customer-care`
      );
      setCCPersons(allData.data.data);
      console.log(allData);
      setLoader(false)
    } catch (error) {
      setLoader(false)
      console.log(error);
    }
  };

  const downloadExcel = async () => {
    try {
      window.open(
        `${process.env.REACT_APP_API_URL}/customer-care/download/csv`,
        "_blank"
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllList();
  }, []);

  return (
    <>
      {loader && searchbutton ? (
        <Text
          color="gray.800"
          fontSize="40px"
          fontWeight="semibold"
          mt="80px"
          pb="80px"
        >
          Loading ...
        </Text>
      ) : (
        <Box width="100%">
          <Flex justifyContent="space-between">
            <Heading as="h4" size="lg" fontWeight="medium">
              Customer Care Executives
            </Heading>
            <Flex gap="10px">
              {loader ? (
                <Button>
                  <Spinner />
                </Button>
              ) : (
                <Button
                  onClick={downloadExcel}
                  variant="outline"
                  border="2px solid teal"
                  leftIcon={<FcDownload />}
                  fontSize={{ base: "12px", md: "16px", lg: "16px" }}
                >
                  Bulk Download
                </Button>
              )}
              <Button
                colorScheme="green"
                onClick={() => navigate("/admin/customer_care/create")}
                fontSize={{ base: "12px", md: "16px", lg: "16px" }}
              >
                Add Executives
              </Button>
            </Flex>
          </Flex>
          <br />
          <div
            style={{
              borderRadius: "7px",
              boxShadow:
                "rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
              backgroundColor: "white",
            }}
            height="30px"
            width="30px"
          >
            <Flex p={{ base: "1", md: "1", lg: "2" }} justifyContent="flex-end">
              <Flex>
                {searchbutton ? null : (
                  <Box mr="10px">
                    <Search
                      search={search}
                      setSearch={setSearch}
                      hidefilter={true}
                      page={page}
                    />
                  </Box>
                )}
                <IconButton
                  onClick={() => {
                    setSearchButton(!searchbutton);
                    setSearch("");
                  }}
                  colorScheme={searchbutton ? "blue" : "red"}
                  aria-label="Search database"
                  icon={searchbutton ? <SearchIcon /> : <CloseIcon />}
                />
              </Flex>
            </Flex>
            <hr />
            <TableContainer>
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>
                      {" "}
                      <Text fontSize="sm">Name</Text>
                    </Th>
                    <Th>
                      <Text fontSize="sm">Email</Text>
                    </Th>
                    <Th>
                      <Text fontSize="sm">Id</Text>
                    </Th>
                    <Th>
                      <Text fontSize="sm">Phone</Text>{" "}
                    </Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {ccPersons?.map((item, i) => (
                    <Tr
                      key={i}
                      onClick={(e) => {
                        if (!e.target.closest(".checkbox_check"))
                          navigate(`/admin/customer_care/${item._id}`);
                      }}
                    >
                      <Td
                        _hover={{
                          cursor: "pointer",
                          textDecoration: "underline",
                        }}
                      >
                        {item.name}
                      </Td>
                      <Td>{item.email}</Td>
                      <Td>{item.created_by?.name || "Admin"}</Td>
                      <Td>{item.phone}</Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          </div>
          <Flex mt="10px" gap="10px" justifyContent="center">
            <Button
              bg="black"
              color="white"
              isDisabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
              Previous page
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
              isDisabled={loader || ccPersons.length < 25}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next page
            </Button>
          </Flex>
        </Box>
      )}
    </>
  );
};

export default CustomerCareList;
