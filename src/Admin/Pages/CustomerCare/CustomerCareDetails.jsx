import {
  Box,
  Button,
  Flex,
  Heading,
  Image,
  Input,
  Text,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Grid,
  useToast,
  useDisclosure,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import { MdKeyboardBackspace } from "react-icons/md";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import PasswordResetModal from "./PasswordResetModal";
import ConfirmationModal from "../../../Fucntions/Modals/ConfirmationModal";
import { setToast } from "../../../Fucntions/Toastfunction";

export default function CustomerCareDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const toast = useToast();

  const [makeFeildsEditable, setMakeFeildsEditable] = useState(false);
  const [executiveDetails, setExecutiveDetails] = useState();
  const [resetmodal, setResetModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const openResetModal = () => {
    // console.log(resetmodal,"dsakjkjsa")
    setResetModal(true);
  };
  const closeResetModal = () => {
    setResetModal(false);
  };

  const getExecutiveDetails = async () => {
    try {
      const details = await axios.get(
        `${process.env.REACT_APP_API_URL}/customer-care/${id}`
      );
      setExecutiveDetails(details.data.data);
      console.log(details);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getExecutiveDetails();
  }, [makeFeildsEditable]);

  function handleOnchangeVenderDetailInput(e) {
    const { name, value } = e.target;
    setExecutiveDetails({
      ...executiveDetails,
      [name]: value,
    });
  }

  function saveExecutiveData() {
    const headers = {
      Authorization: `Bearer ${JSON.parse(
        sessionStorage.getItem("admintoken")
      )}`,
    };
    axios({
      method: "PUT",
      url: `${process.env.REACT_APP_API_URL}/customer-care`,
      data: { ...executiveDetails, id: id },
      headers,
    })
      .then((data) => {
        console.log(data);
        setToast(
          toast,
          "Customer Care Executive Information Changed Successfully",
          "",
          "success",
          "top"
        );
        setMakeFeildsEditable(false);
        getExecutiveDetails();
      })
      .catch((err) => {
        console.log(err);
        setToast(toast, `${err.response.data.err}`, "", "error", "top");
      });
  }

  const deleteExecutive = async () => {
    const headers = {
      Authorization: `Bearer ${JSON.parse(
        sessionStorage.getItem("admintoken")
      )}`,
    };
    axios({
      method: "DELETE",
      url: `${process.env.REACT_APP_API_URL}/customer-care/${id}`,
      headers,
    })
      .then((data) => {
        console.log(data);
        setToast(toast, "Data deleted successfully", "", "success", "top");
        setDeleteModal(!deleteModal);
        navigate("/admin/customer_care");
      })
      .catch((error) => {
        setToast(toast, "Something went wrong", "", "error", "top");
        console.log(error);
      });
  };

  const closeConfirmationModal = () => {
    setDeleteModal(false);
  };

  return (
    <Box p={5}>
      <PasswordResetModal
        id={id}
        isOpen={resetmodal}
        onClose={closeResetModal}
      />
      <Flex justifyContent="space-between">
        <Flex mb="20px" alignItems="center" gap="20px">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            padding="10px"
            border="1px solid grey"
          >
            <MdKeyboardBackspace fontSize="30px" />
          </Button>
          <Heading
            as="h3"
            size="xl"
            fontWeight="medium"
            mb="10px"
            textAlign="left"
          >
            {executiveDetails?.name}
          </Heading>
        </Flex>
        <Button onClick={() => setDeleteModal(true)} colorScheme="red">
          Delete Executive
        </Button>
        <ConfirmationModal
          // button="Delete Vendor"
          heading="Delete Executive"
          action="Are you Sure? You want to Delete this Executive"
          ConfirmButton="Yes Delete"
          onClickFunction={deleteExecutive}
          isOpen={deleteModal}
          onClose={closeConfirmationModal}
        />
      </Flex>

      {/* Vendor Details Card */}
      <Box
        p="3"
        flex="1"
        paddingLeft="20px"
        textAlign="left"
        borderRadius="10px"
        bg="white"
        mb="1rem"
        boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
      >
        <Flex justifyContent="space-between" mb="20px" alignItems="center">
          <Heading as="h3" size="lg" fontWeight="medium">
            Customer Care Executive Details
          </Heading>
          <Flex gap="10px">
            {makeFeildsEditable ? (
              <Button
                colorScheme="red"
                onClick={() => setMakeFeildsEditable(false)}
              >
                Cancel
              </Button>
            ) : (
              <Button
                colorScheme="blue"
                onClick={() => setMakeFeildsEditable(true)}
              >
                Edit Details
              </Button>
            )}
            <Button
              variant="outline"
              colorScheme="blue"
              onClick={() => openResetModal()}
            >
              Reset Password
            </Button>
          </Flex>
        </Flex>
        {makeFeildsEditable ? (
          <Box>
            <FormControl mb="15px">
              <FormLabel>Enter Email address</FormLabel>
              <Input
                type="email"
                placeholder="Enter Email"
                name="email"
                onChange={handleOnchangeVenderDetailInput}
                value={executiveDetails.email}
              />
            </FormControl>
            <FormControl mb="15px">
              <FormLabel>Enter Name</FormLabel>
              <Input
                placeholder="Enter Name"
                name="name"
                onChange={handleOnchangeVenderDetailInput}
                value={executiveDetails?.name}
              />
            </FormControl>
            <FormControl mb="15px">
              <FormLabel>Enter Phone No</FormLabel>
              <Input
                placeholder="Enter Phone"
                name="phone"
                type="number"
                maxLength={10}
                onChange={handleOnchangeVenderDetailInput}
                value={executiveDetails?.phone}
                max={10}
              />
            </FormControl>

            <Button
              onClick={saveExecutiveData}
              isDisabled={
                executiveDetails.name === "" || executiveDetails.email === ""
              }
              colorScheme="green"
            >
              Save
            </Button>
          </Box>
        ) : (
          <Box>
            <Text fontSize="xl"> Executive Id : {executiveDetails?._id}</Text>
            <Text fontSize="xl"> Email : {executiveDetails?.email}</Text>
            <Text fontSize="xl"> Name : {executiveDetails?.name}</Text>
            <Text fontSize="xl"> Phone : {executiveDetails?.phone}</Text>
            <Text fontSize="xl">
              {" "}
              Created By : {executiveDetails?.created_by?.name}
            </Text>
          </Box>
        )}
      </Box>
    </Box>
  );
}
