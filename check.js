import React, { useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getOrderData } from "../../../redux/Admin/AppReducer/orders/action";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  Grid,
  Heading,
  Input,
  Spinner,
  Text,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";
import { setToast } from "../../../Fucntions/Toastfunction";
import ConfirmationModal from "../../../Fucntions/Modals/ConfirmationModal";
import {
  getVendorSingleData,
  getVendorSingleDataPartner,
} from "../../../redux/Admin/AppReducer/vendors/action";
import { useNavigate } from "react-router-dom";
import OrderCards from "./OrderCards";
const AllocatedOrders = () => {
  const navigate = useNavigate();
  const [dataforAction, setDataforAction] = useState([]);
  // *************************    FOR ACCEPTED ORDER MODAL ************************************
  const [acceptconfirm, setAcceptConfirm] = useState(false);
  const openAcceptModal = () => {
    if (dataforAction.length === 0) {
      setToast(toast, "Please Select Any Order First", "", "error");
      return;
    }
    setAcceptConfirm(true);
  };
  const closeAcceptModal = () => setAcceptConfirm(false);
  // **************************** FOR REJECTED ORDER MODAL   ***********************************************
  const [rejectconfirm, setRejectConfirm] = useState(false);
  const openRejectModal = () => {
    if (dataforAction.length === 0) {
      setToast(toast, "Please Select Any Order First", "", "error");
      return;
    }
    setRejectConfirm(true);
  };
  const closeRejectModal = () => setRejectConfirm(false);
  const toast = useToast();
  const [checkbox, setCheckbox] = useState([]);
  const [page, setPage] = useState(1);
  const [orderSearch, setOrderSearch] = useState("");
  console.log(orderSearch, "order");
  let [datatosend, setDataTosend] = useState({
    filter: "allocated_orders",
    search: false,
  });
  const dispatch = useDispatch();
  const partnerDetail = useSelector(
    (state) => state.VendorReducer.singlevendor[0]?.partner
  );
  const isloading = useSelector((state) => state.VendorReducer.isloading);
  console.log(partnerDetail, "detail");

  function handleParentCheckbox(e) {
    if (partnerDetail?.allocated_orders.length === checkbox.length) {
      setCheckbox([]);
      setDataforAction([]);
    } else {
      let arr = partnerDetail?.allocated_orders.map((item, i) => i);
      setCheckbox(arr);
      const itemarr = partnerDetail?.allocated_orders.map(
        (order) => order.suborder_id
      );
      setDataforAction(itemarr);
    }
  }

  function handlechildrenCheckbox(i, item) {
    // console.log(item);
    if (checkbox.includes(i)) {
      let arr = [...checkbox];
      arr = arr.filter((index) => index !== i);
      setCheckbox(arr);
      let dataarr = [...dataforAction];
      dataarr = dataarr.filter((id) => id !== item.suborder_id);
      setDataforAction(dataarr);
    } else {
      let arr = [...checkbox];
      arr.push(i);
      setCheckbox(arr);
      let datarr = [...dataforAction];
      datarr.push(item.suborder_id);
      setDataforAction(datarr);
    }
  }

  let [acceptLoader, setAcceptLoader] = useState(false);
  const AcceptOrderHitApi = () => {
    if (acceptLoader) {
      return;
    }
    setAcceptLoader(true);
    let data = {
      partner_id: JSON.parse(sessionStorage.getItem("id")),
      status: "accepted",
      suborder_ids: dataforAction,
    };
    const headers = {
      Authorization: `Bearer ${JSON.parse(
        sessionStorage.getItem("partnertoken")
      )}`,
    };
    axios({
      method: "PUT",
      url: `${process.env.REACT_APP_API_URL}/suborder/multiple_update`,
      data,
      headers,
    })
      .then((r) => {
        setToast(toast, "Order Accepted", "", "success");
        fetchdata();
        setCheckbox([]);
        setDataforAction([]);
        closeAcceptModal();
        setAcceptLoader(false);
      })
      .catch((err) => {
        setAcceptLoader(false);
        if (err.response.data.err === "Invalid token") {
          sessionStorage.removeItem("partnertoken");
          navigate("partner/login");
          return;
        }
        setToast(toast, `${err.response.data.err}`, "", "error");
      });
  };

  let [rejectLoader, setRejectedLoader] = useState(false);

  const RejectOrderHitApi = () => {
    if (rejectLoader) return;
    setRejectedLoader(true);
    let data = {
      partner_id: JSON.parse(sessionStorage.getItem("id")),
      status: "rejected",
      suborder_ids: dataforAction,
    };
    const headers = {
      Authorization: `Bearer ${JSON.parse(
        sessionStorage.getItem("partnertoken")
      )}`,
    };
    axios({
      method: "PUT",
      url: `${process.env.REACT_APP_API_URL}/suborder/multiple_update`,
      data,
      headers,
    })
      .then((r) => {
        setRejectedLoader(false);
        if (r.data.err) {
          setToast(toast, `${r.data.err}`, "", "error");
          return;
        }
        setToast(toast, "Order Rejected", "", "info");
        closeRejectModal();
        setCheckbox([]);
        setDataforAction([]);
        fetchdata();
      })
      .catch((err) => {
        setRejectConfirm(false);
        if (err.response.data.err === "Invalid token") {
          sessionStorage.removeItem("partnertoken");
          navigate("partner/login");
          return;
        }
        setToast(toast, `${err.response.data.err}`, "", "error");
      });
  };
  let debounceTimer;

  function handleOrderSearchHitApi(e) {
    console.log(e.target.value, "kjsakjjk");
    setOrderSearch(e.target.value);
    if (!e.target.value) {
      setDataTosend({
        filter: "allocated_orders",
        search: false,
      });
    } else {
      setDataTosend({
        filter: "allocated_orders",
        search: true,
        searchparam: e.target.value,
      });
    }
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      fetchdata();
    }, 1000);
  }

  function fetchdata() {
    dispatch(
      getVendorSingleData(
        `${process.env.REACT_APP_API_URL}/partner/${JSON.parse(
          sessionStorage.getItem("id")
        )}?page=${page}`,
        "partnertoken",
        navigate,
        datatosend
      )
    );
  }
  useEffect(() => {
    fetchdata();
  }, [page]);

  useEffect(() => {
    let timeoutId;
    clearTimeout(timeoutId);
    if (!orderSearch) {
      fetchdata();
    } else {
      let data = {
        filter: "allocated_orders",
        search: true,
        searchparam: orderSearch,
      };
      dispatch(
        getVendorSingleData(
          `${process.env.REACT_APP_API_URL}/partner/${JSON.parse(
            sessionStorage.getItem("id")
          )}?page=${page}`,
          "partnertoken",
          navigate,
          data
        )
      );
    }
  }, [orderSearch]);
  return (
    <Box>
      <ConfirmationModal
        isOpen={acceptconfirm}
        onClose={closeAcceptModal}
        heading="Accept Order"
        action="Are You Sure You want to Accept This order"
        onClickFunction={AcceptOrderHitApi}
        ConfirmButton="Accept Order"
        color="green"
        loader={true}
        loading={acceptLoader}
      />
      <ConfirmationModal
        isOpen={rejectconfirm}
        onClose={closeRejectModal}
        heading="Reject Order"
        action="Are You Sure You want to Reject This order"
        onClickFunction={RejectOrderHitApi}
        ConfirmButton="Reject Order"
        loader={true}
        loading={rejectLoader}
      />
      <Flex
        justifyContent="space-between"
        flexDir={{ base: "column", md: "row", lg: "row" }}       
        p="10px"
        bg="gray.100"
        mb="20px"
        style={{
          position: "-webkit-sticky",
          position: "sticky",
          top: "0", // Stick to the top
          zIndex: "100", // Adjust z-index as needed
        }}
      >
        <Box>
          <Heading
            as="h3"
            size="lg"
            fontFamily="NexaText-Trial-Heavy"
            mb="20px"
          >
            Allocated Orders
          </Heading>
          {partnerDetail?.allocated_orders.length > 0 ? (
            <Flex alignItems="left" gap="10px" mb="10px">
              <Checkbox
                bg="white"
                size="lg"
                height="fit-content"
                onChange={handleParentCheckbox}
                isChecked={
                  checkbox.length === partnerDetail?.allocated_orders?.length
                }
              />
              <Text>Select All</Text>
            </Flex>
          ) : null}
        </Box>
        <Flex gap="10px" flexDir="column">
          <Flex gap="10px">
            {/* // pagination button */}
            <Flex gap="10px" justifyContent="center">
              <Button
                bg="black"
                color="white"
                isDisabled={page === 1}
                onClick={() => setPage((prev) => prev - 1)}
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
                <Text fontWeight="bold">{page}</Text>
              </Box>
              <Button
                bg="black"
                color="white"
                isDisabled={partnerDetail?.allocated_orders?.length < 25}
                onClick={() => setPage((prev) => prev + 1)}
              >
                Next Page
              </Button>
            </Flex>
            {/* order rejecting acception button */}
            <Flex gap="10px" justifyContent="flex-end">
              <Button
                bg="#A1BE28"
                color="white"
                fontFamily="NexaText-Trial-Heavy"
                pt="6px"
                _hover={{
                  bg: "white",
                  color: "#A1BE28",
                  border: "1px solid #A1BE28",
                }}
                onClick={openAcceptModal}
                maxWidth="120px"
              >
                {acceptLoader ? <Spinner /> : "Accept Order"}
              </Button>
              <Button
                bg="#A1BE28"
                color="white"
                fontFamily="NexaText-Trial-Heavy"
                pt="6px"
                _hover={{
                  bg: "white",
                  color: "#A1BE28",
                  border: "1px solid #A1BE28",
                }}
                onClick={openRejectModal}
                maxWidth="120px"
              >
                {rejectLoader ? <Spinner /> : "Reject Order"}
              </Button>
            </Flex>
          </Flex>
          <Flex justifyContent="flex-end">
            <Input
              placeholder="search order name"
              onChange={(e) => setOrderSearch(e.target.value)}
              width="200px"
              bg="white"
              flex="flexEnd"
            />
          </Flex>
        </Flex>
      </Flex>
      {isloading ? (
        <Spinner size="xl" marginTop="50px" fontWeight="bold" />
      ) : (
        <Box>
          {partnerDetail?.allocated_orders.length === 0 ? (
            <Text
              fontSize="35px"
              fontWeight="semibold"
              color="red.300"
              mt="200px"
            >
              No Allocated Orders
            </Text>
          ) : (
            <Grid
              templateColumns={{
                base: "repeat(1,1fr)",
                md: "repeat(1,1fr)",
                lg: "repeat(1,1fr",
              }}
              gap="20px"
            >
              {partnerDetail?.allocated_orders?.map((item, i) => (
                <Box
                  key={i}
                  boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
                  borderRadius="7px"
                  bg="white"
                >
                  {/* ***************************************   HEADING AND ID OF INDIVIDUAL ORDER  ********************************************* */}
                  <Flex
                    // bg="#edf26a"
                    bg="#A9BE79"
                    justifyContent="space-between"
                    p="20px 10px 20px 10px"
                    fontWeight="bold"
                  >
                    <Flex gap="10px" alignItems="center">
                      <Checkbox
                        bg="white"
                        size="lg"
                        onChange={() => handlechildrenCheckbox(i, item)}
                        height="fit-content"
                        isChecked={checkbox?.includes(i)}
                      />
                      <Text alignItems="center">{item.name}</Text>
                      <Text alignItems="center">({item.suborder_id})</Text>
                    </Flex>
                    <Text>{item.total_price}</Text>
                  </Flex>
                  <OrderCards item={item} i={i} />
                </Box>
              ))}
            </Grid>
          )}
        </Box>
      )}
      {/* //pagination button */}
      <Flex mt="10px" gap="10px" justifyContent="center">
        <Button
          bg="black"
          color="white"
          isDisabled={page === 1}
          onClick={() => setPage((prev) => prev - 1)}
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
          <Text fontWeight="bold">{page}</Text>
        </Box>
        <Button
          bg="black"
          color="white"
          isDisabled={partnerDetail?.allocated_orders?.length < 25}
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next Page
        </Button>
      </Flex>
    </Box>
  );
};

export default AllocatedOrders;
