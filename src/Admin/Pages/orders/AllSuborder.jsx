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
  useToast,
  Checkbox,
  InputGroup,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverBody,
  Image,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Modal,
  Radio,
  Grid,
  RadioGroup,
  FormControl,
  FormLabel,
  Stack,
} from "@chakra-ui/react";
import "./Date.css";
import { IoFilterSharp } from "react-icons/io5";
import { FaPrint, FaUser } from "react-icons/fa";
import { AiOutlineDownload } from "react-icons/ai";
import { MdMarkEmailRead } from "react-icons/md";
import { getFilteredSubOrderData } from "../../../redux/Admin/AppReducer/orders/action";
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { SearchIcon } from "@chakra-ui/icons";
import SuborderPopupChallan from "../../../SuborderChallan/SuborderPopupChallan";
import AllsuborderDatepicker from "./Datepickerfororder/AllsuborderDatepicker";
import axios from "axios";
import { setToast } from "../../../Fucntions/Toastfunction";
import FilterModal from "./FilterModal";
import DeliveryPartnerForStatusChange from "../SubOrders/DeliveryPartnerForStatusChange";
import * as types from "../../../redux/Admin/AppReducer/orders/action.types";
import ModaldorAllocatevendor from "../SubOrders/ModaldorAllocatevendor";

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
  const [arrofdates, setArrayofDates] = useState([]);
  const [startDate, setStartDate] = useState(null); // for calander
  const [endDate, setEndDate] = useState(null); // for calander
  const [showcalander, setShowCalander] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deliveryPartnerModal, setDeliveryPartnerModal] = useState(false);
  const [selectedDeliveryPartner, setSelectedDeliveryPartner] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [attemptedReason, setAttemptedReason] = useState("");
  const [selectStatus, setSelectStatus] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const { id } = useParams();
  const [loading, setLoading] = useState(false);

  const openModal = () => setIsOpen(true);

  const closeDeliveryPartnerModal = () => {
    setDeliveryPartnerModal(false);
  };
  const openDeliverypartnerModal = () => {
    setDeliveryPartnerModal(true);
  };

  const onOpenCalander = () => {
    setShowCalander(true);
  };
  const closeOpenCalander = () => {
    setShowCalander(false);
  };

  const [alldeliveryPartner, setAllDeliveryPartner] = useState([]);

  function fetchAlldeliveryPartner() {
    const headers = {
      Authorization: `Bearer ${JSON.parse(
        sessionStorage.getItem("admintoken")
      )}`,
    };
    const selectedVendorIds = selected_suborder
      .map((sub) => sub?.currently_allocated_to)
      .filter((id) => !!id);

    if (selectedVendorIds.length === 0) {
      setToast(
        toast,
        "No vendor is allocated to the selected suborders.",
        "",
        "error"
      );
      return;
    }

    const uniqueVendorIds = [...new Set(selectedVendorIds)];

    if (uniqueVendorIds.length > 1) {
      setToast(
        toast,
        "Selected suborders have multiple vendors. Driver allocation is not allowed.",
        "",
        "error"
      );
      return;
    }

    const vendor_id = uniqueVendorIds[0];

    axios
      .post(
        `${process.env.REACT_APP_API_URL}/suborder/admin_status_update/delivery_partner`,
        { vendor_id },
        { headers }
      )
      .then((r) => {
        setAllDeliveryPartner(r.data.delivery_partner);
        openDeliverypartnerModal();
      })
      .catch((err) => {
        console.log(err.message);
      });
  }
  useEffect(() => {
    if (selectStatus === "driver_allocated") {
      fetchAlldeliveryPartner();
    }
    if (
      selectStatus === "allocated" &&
      selected_suborder.some((s) => s.status === "rejected")
    ) {
      openAllocatetovendorModal(selected_suborder[0]?.suborder_id);
    }
  }, [selectStatus]);
  const [selected_suborder, setSelectedSuborder] = useState([]);
  const [selected_suborder_forcsv, setSelected_suborder_forcsv] = useState([]);
  let [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Extract query parameters using URLSearchParams
  const queryParams = new URLSearchParams(location.search);

  // Get specific query parameters
  const filter = queryParams.get("filter") || null;
  const filterdata = queryParams.get("filterdata") || "";

  let arr_of_button = [
    "All",
    "Allocated",
    "Accepted",
    "Printed",
    "Rejected",
    "Fulfilled",
    "Attempted",
    "Out_for_delivery",
    "Conflicted",
    "Cancelled",
    "hold",
  ];

  let arr_of_headings = [
    {
      name: "",
      style: {
        width: "38px",
        paddingRight: "10px", // Adjust the padding value as needed
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    {
      name: "Order no.",
      style: {
        width: "42px",
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    {
      name: "Sub-Order no.",
      style: {
        width: "42px",

        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    {
      name: "Delivery date",
      style: {
        width: "76px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "10px",
      },
    },
    {
      name: "Time Slot",
      style: {
        width: "30px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "15px",
      },
    },
    {
      name: "Name",
      style: {
        width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "20px",
      },
    },
    {
      name: "Phone no.",
      style: {
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "5px",
      },
    },
    {
      name: "City",
      style: {
        width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "3px",
      },
    },
    {
      name: "items",
      style: {
        width: "35px",
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    {
      name: "Order Amount",
      style: {
        width: "50px",
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    {
      name: "Payment mode",
      style: {
        width: "65px",
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    {
      name: "Product name",
      style: {
        width: "52px",
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    {
      name: "Allocated Vendor",
      style: {
        width: "65px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "10px",
      },
    },
    {
      name: "Order Status",
      style: {
        width: "40px",
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    {
      name: "Driver Name",
      style: {
        width: "50px",
        marginLeft: "15px",
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    {
      name: "Driver Status",
      style: {
        width: "50px",
        whiteSpace: "normal",
        wordBreak: "break-word",
        marginLeft: "10px",
      },
    },
    {
      name: "Customer Type",
      style: {
        width: "65px",
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
  ];

  function truncateString(str, maxLength) {
    if (str?.length > maxLength) {
      return str.slice(0, maxLength) + "...";
    }
    return str;
  }

  function calculatetotalprice(item) {
    let price = item.line_items.reduce((acc, curr) => {
      return acc + Number(curr.price);
    }, 0);
    if (item.suborder_name && item.suborder_name.split("_")[1] == 1) {
      price = price + item.shipping_charges;
    }
    return price;
  }

  function handlePageChange(num) {
    setPage((pre) => pre + num);
  }
  function processString(inputString) {
    var processedString = inputString.toUpperCase().replace(/_/g, " ");
    return processedString;
  }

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

  ////    CHECKBOX SELECT ALLLL
  function handleParentCheckbox(e) {
    let arr = [];
    for (let i = 0; i < suborder.length; i++) {
      let obj = {};
      obj.OrderNo = suborder[i].name;
      obj.subOrder_No = suborder[i].suborder_name;
      obj.Delivery_date = suborder[i].to_be_shipped_on;
      obj.Time_Slot = suborder[i].time_slot;
      obj.Name = suborder[i].shipping_address.name;
      obj.Phone_No = suborder[i].shipping_address.phone;
      obj.City = suborder[i].english_city;
      obj.Items = suborder[i].line_items.length;
      obj.Order_Amount = calculatetotalprice(suborder[i]);
      obj.Payment_mode =
        suborder[i].financial_status === "paid" ? "Paid" : "COD";
      obj.Product_name = suborder[i].line_items[0]?.name;
      obj.Allocated_vendor = suborder[i].allocated_vendor_name;
      obj.status = suborder[i].status;
      obj.Driver_name = suborder[i].allocated_driver_name;
      obj.Driver_Status =
        suborder[i].allocated_driver_status === "driver_allocated"
          ? null
          : suborder[i].allocated_driver_status;
      arr.push(obj);
    }

    if (selected_suborder?.length === suborder?.length) {
      setSelectedSuborder([]);
      setSelected_suborder_forcsv([]);
    } else {
      setSelectedSuborder(suborder);
      setSelected_suborder_forcsv(arr);
    }
    console.log(arr, "arr");
  }

  function handlechildrenCheckbox(i, item) {
    let csv_arr = [...selected_suborder_forcsv];
    let arr = [...selected_suborder];
    let obj = {};
    if (selected_suborder?.some((k) => k.suborder_id === item.suborder_id)) {
      arr = arr.filter((k) => k.suborder_id !== item.suborder_id);
      csv_arr = csv_arr.filter((k) => k.subOrder_No !== item.suborder_name);
    } else {
      arr.push(item);
      obj.OrderNo = item.name;
      obj.subOrder_No = item.suborder_name;
      obj.Delivery_date = item.to_be_shipped_on;
      obj.Time_Slot = item.time_slot;
      obj.Name = item.shipping_address.first_name;
      obj.Phone_No = item.shipping_address.phone;
      obj.City = item.english_city;
      obj.Items = item.line_items.length;
      obj.Order_Amount = calculatetotalprice(item);
      obj.Payment_mode = item.financial_status === "paid" ? "Paid" : "COD";
      obj.Product_name = item.line_items[0]?.name;
      obj.Allocated_vendor = item.allocated_vendor_name;
      obj.status = item.status;
      obj.Driver_name = item.allocated_driver_name;
      obj.Driver_Status =
        item.allocated_driver_status === "driver_allocated"
          ? null
          : item.allocated_driver_status;
      csv_arr.push(obj);
    }
    setSelectedSuborder(arr);
    setSelected_suborder_forcsv(csv_arr);
  }

  // ****************************   FOR Change Order Status  *********************************
  const openChangeStatusModal = () => {
    if (selected_suborder.length === 0) {
      setToast(toast, "Please select at least one suborder", "", "error");
      return;
    }
    setIsModalOpen(true);

    // Reset inputs on open:
    setSelectStatus("");
    setRejectionReason("");
    setAttemptedReason("");
  };

  //// For closing Order Status Modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  const getAllSubOrders = async (suborder) => {
    try {
      const REQ_URL = `${process.env.REACT_APP_API_URL}/suborder/all`;

      const body = {
        filter: true,
        filterdata:
          suborder.suborder_name?.split("_")[0]?.split("#")[1] ||
          suborder.name?.split("#")[1],
      };

      const response = await axios.post(REQ_URL, body, {
        headers: {
          Authorization: `Bearer ${JSON.parse(
            sessionStorage.getItem("admintoken")
          )}`,
          "Content-Type": "application/json",
        },
      });
      if (response.statusText === "OK") {
        console.log(response.data, "------------------->data");
        return response.data;
      } else {
        return [];
      }
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  const handleChangeStatusSubmit = async (
    suborder_ids,
    allocated_partner_id
  ) => {
    if (!selectStatus) {
      setToast(toast, "Please select a status", "", "error");
      return;
    }

    let allRelatedSuborders = [];
    for (const sub of selected_suborder) {
      const related = await getAllSubOrders(sub);
      allRelatedSuborders.push(...related);
    }
    const uniqueSuborderIds = [
      ...new Set(allRelatedSuborders.map((s) => s.suborder_id)),
    ];
    // Prepare payload for all selected suborders
    const payload = {
      suborder_ids: uniqueSuborderIds,
      status: selectStatus,
      dp_id: selectedDeliveryPartner,
      rejectionReason:
        selectStatus === "rejected" ? rejectionReason : undefined,
      attemptedReason: "attempted" ? attemptedReason : undefined,
      current_user: { name: "AdminUser", userId: "admin123" },
    };

    try {
      const headers = {
        Authorization: `Bearer ${JSON.parse(
          sessionStorage.getItem("admintoken")
        )}`,
      };
      const res = await axios.put(
        `${process.env.REACT_APP_API_URL}/suborder/admin_status_update`,
        payload,
        { headers }
      );

      const { updated_suborders = [], failed_suborders = [] } = res.data;

      if (updated_suborders.length > 0 && failed_suborders.length === 0) {
        setToast(
          toast,
          "All selected suborders updated successfully.",
          "",
          "success"
        );
      } else if (updated_suborders.length > 0 && failed_suborders.length > 0) {
        setToast(
          toast,
          `Some suborders updated (${updated_suborders.length}) but ${failed_suborders.length} failed.`,
          "",
          "warning",
          "top",
          3000
        );
      } else if (failed_suborders.length > 0) {
        setToast(toast, "Failed to update any suborders.", "", "error");
      }

      // Only refresh and close if at least one was updated
      if (updated_suborders.length > 0) {
        filterSuborder();
        setSelectedSuborder([]);
        closeModal();
      }
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Unexpected error occurred";
      setToast(toast, `Error: ${errorMessage}`, "", "error");
    }
  };

  const renderModalContent = (suborder) => {
    switch (suborder?.status) {
      case "allocated":
        return (
          <>
            <RadioGroup
              defaultValue={undefined}
              onChange={(value) => {
                setSelectStatus(value);
                if (value !== "rejected") {
                  setRejectionReason("");
                }
              }}
            >
              <Stack gap="10px" mb={4}>
                <Radio colorScheme="green" value="accepted">
                  Accept
                </Radio>
                <Radio colorScheme="red" value="rejected">
                  Reject
                </Radio>
              </Stack>
            </RadioGroup>
            {selectStatus === "rejected" && (
              <FormControl mt={4} isRequired>
                <FormLabel>Rejection Reason</FormLabel>
                <Input
                  placeholder="Enter reason for rejection"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                />
              </FormControl>
            )}
          </>
        );
      case "rejected":
        return (
          <>
            <RadioGroup
              defaultValue={undefined}
              onChange={(value) => setSelectStatus(value)}
            >
              <Radio colorScheme="green" value="allocated">
                Allocate to Vendor
              </Radio>
            </RadioGroup>
          </>
        );
      case "accepted":
        return (
          <>
            <RadioGroup
              defaultValue={undefined}
              onChange={(value) => {
                setSelectStatus(value);
                if (value !== "attempted") {
                  setAttemptedReason("");
                }
              }}
            >
              <Grid templateColumns="repeat(2,1fr)" gap="10px">
                <Radio colorScheme="green" value="allocated">
                  Allocated
                </Radio>
                <Radio colorScheme="green" value="printed">
                  Printed
                </Radio>
                <Radio colorScheme="green" value="out_for_delivery">
                  Out for Delivery
                </Radio>
                <Radio colorScheme="green" value="fulfilled">
                  Fulfilled
                </Radio>
                <Radio colorScheme="green" value="attempted">
                  Attempted
                </Radio>
                <Radio colorScheme="green" value="driver_allocated">
                  Allocate Driver
                </Radio>
              </Grid>
            </RadioGroup>
          </>
        );
      case "printed":
        return (
          <>
            <RadioGroup
              defaultValue={undefined}
              onChange={(value) => {
                setSelectStatus(value);
                if (value !== "attempted") {
                  setAttemptedReason("");
                }
              }}
            >
              <Grid templateColumns="repeat(2,1fr)" gap="10px">
                <Radio colorScheme="green" value="allocated">
                  Allocated
                </Radio>
                <Radio colorScheme="green" value="accepted">
                  Accepted
                </Radio>
                <Radio colorScheme="green" value="out_for_delivery">
                  Out for Delivery
                </Radio>
                <Radio colorScheme="green" value="fulfilled">
                  Fulfilled
                </Radio>
                <Radio colorScheme="green" value="attempted">
                  Attempted
                </Radio>
                <Radio colorScheme="green" value="driver_allocated">
                  Allocate Driver
                </Radio>
              </Grid>
            </RadioGroup>
          </>
        );
      case "attempted":
        return (
          <>
            <RadioGroup
              defaultValue={undefined}
              onChange={(value) => setSelectStatus(value)}
            >
              <Grid templateColumns="repeat(2,1fr)" gap="10px">
                <Radio colorScheme="green" value="allocated">
                  Allocated
                </Radio>
                <Radio colorScheme="green" value="accepted">
                  Accepted
                </Radio>
                <Radio colorScheme="green" value="out_for_delivery">
                  Out for Delivery
                </Radio>
                <Radio colorScheme="green" value="fulfilled">
                  Fulfilled
                </Radio>
                <Radio colorScheme="green" value="printed">
                  Printed
                </Radio>
                <Radio colorScheme="green" value="driver_allocated">
                  Allocate Driver
                </Radio>
              </Grid>
            </RadioGroup>
          </>
        );
      case "driver_allocated":
        return (
          <>
            <RadioGroup
              defaultValue={undefined}
              onChange={(value) => {
                setSelectStatus(value);
                if (value !== "attempted") {
                  setAttemptedReason("");
                }
              }}
            >
              <Grid templateColumns="repeat(2,1fr)" gap="10px">
                <Radio colorScheme="green" value="allocated">
                  Allocated
                </Radio>
                <Radio colorScheme="green" value="accepted">
                  Accepted
                </Radio>
                <Radio colorScheme="green" value="attempted">
                  Attempted
                </Radio>
                <Radio colorScheme="green" value="out_for_delivery">
                  Out For Delivery
                </Radio>
                <Radio colorScheme="green" value="printed">
                  Printed
                </Radio>
                <Radio colorScheme="green" value="fulfilled">
                  Fulfilled
                </Radio>
              </Grid>
            </RadioGroup>
          </>
        );
      case "out_for_delivery":
        return (
          <>
            <RadioGroup
              defaultValue={undefined}
              onChange={(value) => {
                setSelectStatus(value);
                if (value !== "attempted") {
                  setAttemptedReason("");
                }
              }}
            >
              <Grid templateColumns="repeat(2,1fr)" gap="10px">
                <Radio colorScheme="green" value="allocated">
                  Allocated
                </Radio>
                <Radio colorScheme="green" value="accepted">
                  Accepted
                </Radio>
                <Radio colorScheme="green" value="attempted">
                  Attempted
                </Radio>
                <Radio colorScheme="green" value="fulfilled">
                  Fulfilled
                </Radio>
                <Radio colorScheme="green" value="printed">
                  Printed
                </Radio>
                <Radio colorScheme="green" value="driver_allocated">
                  Allocate Driver
                </Radio>
              </Grid>
            </RadioGroup>
          </>
        );
      case "fulfilled":
        return (
          <>
            <RadioGroup
              defaultValue={undefined}
              onChange={(value) => {
                setSelectStatus(value);
                if (value !== "attempted") {
                  setAttemptedReason("");
                }
              }}
            >
              <Grid templateColumns="repeat(2,1fr)" gap="10px">
                <Radio colorScheme="green" value="allocated">
                  Allocated
                </Radio>
                <Radio colorScheme="green" value="accepted">
                  Accepted
                </Radio>
                <Radio colorScheme="green" value="attempted">
                  Attempted
                </Radio>
                <Radio colorScheme="green" value="out_for_delivery">
                  Out For Delivery
                </Radio>
                <Radio colorScheme="green" value="printed">
                  Printed
                </Radio>
                <Radio colorScheme="green" value="driver_allocated">
                  Allocate Driver
                </Radio>
              </Grid>
            </RadioGroup>
          </>
        );
      default:
        return null;
    }
  };

  // ***************************    MODAL FOR ALLOCATE VENDOR  *****************************************
  let [allocatetovendor, setAllocatetoVendor] = useState();
  let [relatedId, setRelatedId] = useState(null);
  const openAllocatetovendorModal = (relid) => {
    setRelatedId(relid);
    setAllocatetoVendor(true);
  };
  const closeAllocatedvendorModal = () => setAllocatetoVendor(false);

  //////   FOR CHALLAN
  const [challanshow, setChallanShow] = useState(false);
  const openchallanmodal = () => {
    setChallanShow(true);
  };
  const closechallanmodal = () => {
    setChallanShow(false);
  };

  let decodedData = {};
  const cookies = document.cookie.split(";");
  for (const cookie of cookies) {
    const [name, ...value] = cookie.trim().split("=");
    if (name === "filters") {
      decodedData = JSON.parse(value.join("="));
    }
  }
  // ****************************   FOR FILTERING THE SUBORDER *********************************
  const [selectedDataForFilter, setSelectedDataForFilter] = useState(
    filter == "true"
      ? { ...decodedData }
      : {
          filter: null,
          date: null,
          city: null,
          payment: null,
          driver: null,
          delivery_method: null,
          time_slot: null,
        }
  );

  useEffect(() => {
    const cookies = document.cookie.split(";");
    for (const cookie of cookies) {
      const [name, ...value] = cookie.trim().split("=");
      if (name === "filters") {
        const decodedData = JSON.parse(value.join("="));
        setSelectedDataForFilter(decodedData);

        if (filter == "true") {
          dispatch(
            getFilteredSubOrderData(
              `${process.env.REACT_APP_API_URL}/suborder/${orderstatus}?page=${page}`,
              toast,
              navigate,
              decodedData
            )
          );
        }
      }
    }
  }, [filter]);

  async function FilterSuborderDate(date) {
    let data = {
      filter: false,
      filterdata: "all",
    };
    if (date) {
      data = {
        filter: true,
        filterdata: date,
      };
    } else {
      data = {
        filter: false,
        filterdata: "all",
      };
    }
    setSelectedDataForFilter(data);
    setSearchParams(data);
    setPage(1);
    // dispatch(
    //   getFilteredSubOrderData(
    //     `${process.env.REACT_APP_API_URL}/suborder/${orderstatus}?page=${page}`,
    //     toast,
    //     navigate,
    //     data
    //   )
    // );
  }

  function filterSuborder() {
    console.log(selectedDataForFilter, "djkhsd");
    // dispatch(
    //   getFilteredSubOrderData(
    //     selectedDataForFilter.filter
    //       ? `${process.env.REACT_APP_API_URL}/suborder/${orderstatus}?page=${page}&filter=${selectedDataForFilter.filter}&filterdata=${selectedDataForFilter.filterdata}`
    //       : `${process.env.REACT_APP_API_URL}/suborder/${orderstatus}?page=${page}`,
    //     toast,
    //     navigate,
    //     selectedDataForFilter
    //   )
    // );
    dispatch(
      getFilteredSubOrderData(
        `${process.env.REACT_APP_API_URL}/suborder/${orderstatus}?page=${page}`,
        toast,
        navigate,
        selectedDataForFilter
      )
    );
  }

  function FilterSuborderName(e) {
    let data;
    if (e.target.value) {
      data = {
        filter: true,
        filterdata: e.target.value,
      };
    } else {
      data = {
        filter: false,
        filterdata: "all",
      };
    }
    setSelectedDataForFilter(data);
    // setSearchParams(data);
  }
  useEffect(() => {
    setPage(1);
    filterSuborder();
  }, [orderstatus]);

  useEffect(() => {
    filterSuborder();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  // useEffect(() => {
  //   if (searchbutton) {
  //     filterSuborder();
  //   }
  // }, [searchbutton]);

  const capatilizedWord = (str) => {
    if (!str) return;
    let word = str.split(" ");
    let final = word.map((element) => {
      return element.charAt(0).toUpperCase() + element.slice(1);
    });
    return final.join(" ");
  };

  useEffect(() => {
    // let timeoutId;
    // timeoutId = setTimeout(() => {
    setPage(1);
    filterSuborder();
    // }, 1000);
    // return () => {
    //   clearTimeout(timeoutId);
    // };
  }, [selectedDataForFilter]);

  ////// HOVERING ON ITEMS
  const [hoveredItemsShowProd, setHoveredItemsShowProd] = useState(null);

  const handleMouseEnteronItems = (index) => {
    setHoveredItemsShowProd(index);
  };

  const handleMouseLeaveonItems = () => {
    setHoveredItemsShowProd(null);
  };

  //// HOVERING ON PRODUCTSSS
  const [hoveredProd, setHoveredProd] = useState(null);

  const handleMouseEnteronProd = (index) => {
    setHoveredProd(index);
  };

  const handleMouseLeaveonProd = () => {
    setHoveredProd(null);
  };

  // **********************************  ALLOCATE TO VENDOR **************************************
  const [vendor, setVendor] = useState([]);
  const [loadervendor, setLoaderVendor] = useState(false);

  function getAvailableVendors() {
    if (loadervendor) {
      return;
    }
    setLoaderVendor(true);

    const headers = {
      Authorization: `Bearer ${JSON.parse(
        sessionStorage.getItem("admintoken")
      )}`,
    };
    axios({
      method: "get",
      withCredentials: false,
      url: `${process.env.REACT_APP_API_URL}/suborder/getAvailableVendors`,
      headers: headers,
    })
      .then((r) => {
        setVendor(r.data);
        setLoaderVendor(false);
      })
      .catch((e) => {
        if (e.response.data.err === "Invalid token") {
          sessionStorage.removeItem("admintoken");
          navigate("/admin/login");
          return;
        }
        console.log(e);
        setToast(toast, `${e.response.data.err}`, "", "error");
        setLoaderVendor(false);
      });
  }

  // ********************************** Filter Modal ***************************
  const [suborderFilterModalstatus, setSuborderFilterModalstatus] =
    useState(false);
  const [suborderFilter, setSuborderFilter] = useState({});

  const onOpenSuborderFilterModal = () => {
    setSuborderFilterModalstatus(true);
  };

  const onCloseSuborderFilterModal = () => {
    setSuborderFilterModalstatus(false);
  };

  return (
    <>
      <SuborderPopupChallan
        isOpen={challanshow}
        challan={selected_suborder}
        onClose={closechallanmodal}
      />

      <FilterModal
        isOpen={suborderFilterModalstatus}
        onClose={onCloseSuborderFilterModal}
        selectedDataForFilter={selectedDataForFilter}
        setSelectedDataForFilter={setSelectedDataForFilter}
      />

      <Box width="100%">
        <Flex justifyContent="space-between" alignItems="center">
          <Heading as="h4" size="lg" fontWeight="medium">
            {processString(orderstatus)} SUB-ORDERS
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
                    orderstatus === item.toLocaleLowerCase() ? "solid" : "ghost"
                  }
                  fontSize="12px"
                  onClick={(e) => {
                    navigate(
                      `/admin/order/suborder/${item.toLocaleLowerCase()}`
                    );
                    setSelectedDataForFilter({});
                    setOrderStatus(item.toLocaleLowerCase());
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
          <Flex
            width="150px"
            p="1px 10px 1px 10px"
            backgroundColor="white"
            boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
            alignContent="center" // Align the content vertically to the center
            justifyContent="center"
          >
            <Flex alignItems="center" gap="10px">
              <Checkbox
                bg="white"
                size="lg"
                style={{ width: "24px", height: "24px" }}
                height="fit-content"
                onChange={handleParentCheckbox}
                isChecked={selected_suborder?.length === suborder.length}
              />
              <Text>Select All</Text>
            </Flex>
          </Flex>
          <Flex direction="column">
            <Flex
              width="140px"
              height="100%"
              p="0px 10px 0px 10px"
              backgroundColor="white"
              boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
              justifyContent="center"
              alignItems="center"
              alignContent="center"
              onClick={() => {
                setShowCalander(true);
              }}
              _hover={{ cursor: "pointer" }}
              gap="10px"
            >
              <AiOutlineDownload fontSize="20px" color="gray" />
              <Text>Download CSV</Text>
            </Flex>
          </Flex>
          <Flex
            width="140px"
            p="0px 10px 0px 10px"
            backgroundColor="white"
            boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
            justifyContent="center"
            onClick={openchallanmodal}
            alignItems="center"
            alignContent="center"
            _hover={{ cursor: "pointer" }}
            gap="10px"
          >
            <FaPrint fontSize="20px" color="gray" />
            <Text>Print Challan</Text>
          </Flex>
          {/* filter */}
          <Flex
            width="140px"
            p="0px 10px 0px 10px"
            backgroundColor="white"
            boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
            justifyContent="center"
            onClick={onOpenSuborderFilterModal}
            alignItems="center"
            alignContent="center"
            _hover={{ cursor: "pointer" }}
            gap="10px"
          >
            <IoFilterSharp fontSize="20px" color="gray" />
            <Text>Filters</Text>
          </Flex>
          {/* change Order status */}
          <Flex
            width="140px"
            p="0px 10px 0px 10px"
            backgroundColor="white"
            boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
            justifyContent="center"
            onClick={openChangeStatusModal}
            alignItems="center"
            alignContent="center"
            _hover={{ cursor: "pointer" }}
            gap="10px"
            isDisabled={selected_suborder.length === 0}
          >
            <Text>Change Order Status</Text>
          </Flex>

          <Modal isOpen={isModalOpen} onClose={closeModal} isCentered size="lg">
            <ModalOverlay />
            <ModalContent>
              <ModalHeader>Change Status</ModalHeader>
              <ModalCloseButton />
              <ModalBody>
                {selected_suborder.length > 0 &&
                  renderModalContent(selected_suborder[0])}
                {selectStatus === "attempted" && (
                  <FormControl mt={4} isRequired>
                    <FormLabel>Attempted Reason</FormLabel>
                    <Input
                      placeholder="Enter reason for attempted delivery"
                      value={attemptedReason}
                      onChange={(e) => setAttemptedReason(e.target.value)}
                    />
                  </FormControl>
                )}
              </ModalBody>
              <ModalFooter>
                <Button variant="ghost" onClick={closeModal} mr={3}>
                  Cancel
                </Button>
                <Button
                  colorScheme="blue"
                  onClick={() =>
                    handleChangeStatusSubmit(
                      selected_suborder.suborder_id,
                      selected_suborder.currently_allocated_to
                    )
                  }
                  isDisabled={
                    !selectStatus ||
                    (selectStatus === "rejected" && !rejectionReason.trim()) ||
                    (selectStatus === "attempted" && !attemptedReason.trim()) 
                  }
                >
                  Submit
                </Button>
              </ModalFooter>
            </ModalContent>
          </Modal>

          {/* Delivery Partner Modal */}
          <DeliveryPartnerForStatusChange
            isOpen={deliveryPartnerModal}
            onClose={closeDeliveryPartnerModal}
            setSelectedStatus={setSelectStatus}
            setIsOpen={setIsOpen}
            alldeliveryPartner={alldeliveryPartner}
            suborder_id={suborder?.suborder_id}
            currently_allocated_to={suborder?.currently_allocated_to}
            handleSuborderStatusUpdate={handleChangeStatusSubmit}
            setSelectedDeliveryPartner={setSelectedDeliveryPartner}
            selectedDeliveryPartner={selectedDeliveryPartner}
            isLoading={isLoading}
          />

          {/* Vendor Modal */}
          <ModaldorAllocatevendor
            isOpen={allocatetovendor}
            onClose={closeAllocatedvendorModal}
            relatedId={relatedId}
            setSelectedStatus={setSelectStatus}
            changeStatusClose={closeModal}
            isSuborderRender={true}
          />
          <Box
            p="0px 10px 0px 10px"
            backgroundColor="white"
            boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
            justifyContent="space-between"
            position="relative" // Ensure the input takes full space within the Box
          >
            <InputGroup>
              <SearchIcon color="gray.300" h={10} fontSize="30px" />
              <Input
                placeholder="Search Order"
                onChange={FilterSuborderName}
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
        </Flex>

        {showcalander && (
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
        )}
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
            {suborder.length > 0 ? (
              <TableContainer mt="-20px" width="100%" textAlign="left">
                <Table variant="simple">
                  <Thead p="0px 0px 0px 5px" bg="gray.100">
                    <Tr p="0px 0px 0px 5px" bg="gray.100">
                      {arr_of_headings.map((name) => {
                        return (
                          <Th textAlign="left" p="0px 0px 0px 5px">
                            <Text
                              fontSize="10px"
                              style={{ ...name.style, textAlign: "left" }}
                            >
                              {name.name}
                            </Text>
                          </Th>
                        );
                      })}
                    </Tr>
                  </Thead>
                  <Tbody>
                    {console.log(suborder, "suborder")}
                    {suborder?.map((item, i) => (
                      <Tr
                        fontSize="12px"
                        key={i}
                        _hover={{ cursor: "pointer" }}
                        onClick={() =>
                          navigate(
                            `/admin/order/suborder/${orderstatus}/${item?.suborder_id}`
                          )
                        }
                        width="100%"
                      >
                        <Td
                          width="30px"
                          p="0px 0px 0px 5px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        >
                          <Checkbox
                            size="lg"
                            style={{ width: "24px", height: "24px" }}
                            onChange={() => handlechildrenCheckbox(i, item)}
                            isChecked={selected_suborder?.some(
                              (k) => k.suborder_id === item.suborder_id
                            )}
                          />
                        </Td>
                        <Td
                          width="50px"
                          p="0px"
                          pl="6px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {item?.name}
                        </Td>
                        <Td
                          width="50px"
                          p="0px"
                          pl="4px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {item?.suborder_name}
                        </Td>
                        <Td
                          width="50px"
                          p="0px"
                          pl="10px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {formatDate(item?.to_be_shipped_on)}
                        </Td>
                        <Td
                          whiteSpace="normal"
                          wordBreak="break-word"
                          p="0px"
                          width="80px"
                        >
                          {item?.time_slot}
                        </Td>
                        <Td
                          whiteSpace="normal"
                          wordBreak="break-word"
                          p="0px"
                          width="80px"
                          textAlign="center"
                        >
                          {capatilizedWord(item?.shipping_address?.name)}
                        </Td>
                        <Td
                          width="80px"
                          p="0px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                          pl="5px"
                        >
                          {item?.shipping_address?.phone}
                        </Td>
                        <Td
                          width="40px"
                          p="0px"
                          pl="8px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {capatilizedWord(item?.english_city)}
                        </Td>
                        <Td
                          width="35px"
                          p="0px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                          pl="3px"
                          onMouseEnter={() => handleMouseEnteronItems(i)}
                          onMouseLeave={handleMouseLeaveonItems}
                        >
                          <Popover
                            key={i}
                            isOpen={hoveredItemsShowProd === i}
                            onClose={() => setHoveredItemsShowProd(null)}
                            placement="right"
                          >
                            <PopoverTrigger>
                              <Box
                                onMouseEnter={() => handleMouseEnteronItems(i)}
                                onMouseLeave={handleMouseLeaveonItems}
                                cursor="pointer"
                              >
                                {item?.line_items?.length} Items
                              </Box>
                            </PopoverTrigger>
                            <PopoverContent
                              onMouseEnter={() => handleMouseEnteronItems(i)}
                              onMouseLeave={handleMouseLeaveonItems}
                              width="320px"
                            >
                              <PopoverBody>
                                <Flex p="5px" gap="10px" direction="column">
                                  {item.line_items.map((prod) => (
                                    <Flex
                                      justifyContent="space-between"
                                      gap="5px"
                                      alignContent="center"
                                      alignItems="center"
                                    >
                                      <Flex
                                        gap="10px"
                                        alignContent="center"
                                        alignItems="center"
                                      >
                                        <Image
                                          src={
                                            prod.properties.find(
                                              (k) => k.name === "_product_image"
                                            )?.value
                                          }
                                          h="60px"
                                          w="60px"
                                          borderRadius="20px"
                                        />
                                        <Flex direction="column">
                                          <Text
                                            color="blue"
                                            fontSize="16px"
                                            fontWeight="semibold"
                                            textAlign="left"
                                          >
                                            {prod.name}
                                          </Text>
                                          <Text
                                            color="gray"
                                            fontSize="14px"
                                            fontWeight="semibold"
                                            textAlign="left"
                                          >
                                            {prod.sku}
                                          </Text>
                                        </Flex>
                                      </Flex>
                                      <Flex>
                                        <Text
                                          fontSize="20px"
                                          fontWeight="semibold"
                                        >
                                          x
                                        </Text>
                                        <Text
                                          fontSize="20px"
                                          fontWeight="semibold"
                                        >
                                          {prod.fulfillable_quantity}
                                        </Text>
                                      </Flex>
                                    </Flex>
                                  ))}
                                </Flex>
                              </PopoverBody>
                            </PopoverContent>
                          </Popover>
                        </Td>
                        <Td
                          width="35px"
                          p="0px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                          pl="16px"
                        >
                          {calculatetotalprice(item)}
                        </Td>
                        <Td
                          width="50px"
                          p="0p"
                          whiteSpace="normal"
                          wordBreak="break-word"
                          pl={"18px"}
                        >
                          {item?.financial_status === "paid" ? "Paid" : "COD"}
                        </Td>

                        <Td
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
                        </Td>

                        <Td
                          width="100px"
                          p="0px"
                          pl="2px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {capatilizedWord(item?.allocated_vendor_name)}
                        </Td>
                        <Td
                          width="55px"
                          p="0px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {capatilizedWord(item?.status)}
                        </Td>
                        <Td
                          width="80px"
                          p="0px 0px 0px 10px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {/* {new Date(
                            item.created_at?.split("T")[0]
                          )?.toLocaleDateString("en-GB")} */}
                          {capatilizedWord(item?.allocated_driver_name)}
                        </Td>
                        <Td
                          width="80px"
                          p="0px"
                          pl="5px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {item?.allocated_driver_status ===
                            "out_for_delivery" ||
                          item?.allocated_driver_status === "attempted" ||
                          item?.allocated_driver_status === "fulfilled"
                            ? capatilizedWord(item?.allocated_driver_status)
                            : null}
                        </Td>
                        <Td
                          width="80px"
                          p="0px"
                          pl="5px"
                          whiteSpace="normal"
                          wordBreak="break-word"
                        >
                          {item?.customer_locale === "en-QA"
                            ? "English Customer"
                            : "Arabic Customer"}
                        </Td>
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
    </>
  );
};

export default AllSuborder;
