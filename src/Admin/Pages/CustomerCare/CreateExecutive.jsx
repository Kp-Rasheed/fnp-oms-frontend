import React, { useState } from "react";
import {
  FormControl,
  FormLabel,
  Heading,
  Box,
  Input,
  Flex,
  Button,
  useToast,
  InputGroup,
  InputRightElement,
  Spinner,
} from "@chakra-ui/react";
import { MdKeyboardBackspace } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { setToast } from "../../../Fucntions/Toastfunction";
import axios from "axios";

const CreateExecutive = () => {
  const [passshow, setpassShow] = React.useState(false);
  const handlePassShowClick = () => setpassShow(!passshow);

  const [show, setShow] = React.useState(false);
  const handleClick = () => setShow(!show);

  const toast = useToast();
  const [executiveDetails, setExecutiveDetails] = useState({
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    confirm_password: "",
    phone: "",
  });
  const navigate = useNavigate();

  function handlechange(e) {
    const { name, value } = e.target;

    // Check if the first character is a space
    if (value.charAt(0) === " ") {
      // Remove the first character (space)
      e.target.value = value.slice(1);
      return;
    }
    if (name === "partner_confirm_password") {
      if (e.nativeEvent?.inputType === "deleteContentBackward") {
        setExecutiveDetails({
          ...executiveDetails,
          [name]: value,
        });
        return;
      }
      if (executiveDetails.password === "") {
        setToast(toast, "Enter your password First", "", "error");
        return;
      }
    }
    setExecutiveDetails({
      ...executiveDetails,
      [name]: value,
    });
  }

  const [loader, setLoader] = useState(false);
  async function handleSubmit() {
    if (executiveDetails.password !== executiveDetails.confirm_password) {
      setToast(toast, "Password Doesn't Match", "", "error");
      return;
    }
    setLoader(true);
    const param = {
      name: executiveDetails.first_name + " " + executiveDetails.last_name,
      email: executiveDetails.email,
      password: executiveDetails.password,
      phone: executiveDetails.phone,
    };
    const headers = {
      Authorization: `Bearer ${JSON.parse(
        sessionStorage.getItem("admintoken")
      )}`,
    };
    axios({
      method: "Post",
      url: `${process.env.REACT_APP_API_URL}/customer-care`,
      headers,
      data: param,
    })
      .then((r) => {
        console.log(r);
        setToast(toast, `Executive saved successfully`, "", "success");
        setLoader(false);
        navigate("/admin/customer_care")
      })
      .catch((err) => {
        console.log(err, "err");
        setToast(toast, `${err.message}`, "", "error");
        setLoader(false);
      });
  }

  return (
    // MAIN BOX
    <Box
      width={{ base: "95%", md: "80%", lg: "60%" }}
      margin="auto"
      fontSize={{ base: "12px", md: "16px", lg: "16px" }}
    >
      {/* VENDOR PERSONAL DETAIL */}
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
          Create Executive
        </Heading>
      </Flex>
      <Box
        boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
        p="6"
        bg="white"
        borderRadius="10px"
        paddingTop="2rem"
      >
        <Heading as="h3" size="lg">
          Customer Care Executive Details
        </Heading>
        <Flex gap="10px" mt="20px">
          <FormControl>
            <FormLabel>First Name</FormLabel>
            <Input
              placeholder="Enter First Name"
              name="first_name"
              onChange={handlechange}
            />
          </FormControl>
          <FormControl>
            <FormLabel>Last Name</FormLabel>
            <Input
              placeholder="Enter Last Name"
              name="last_name"
              onChange={handlechange}
            />
          </FormControl>
        </Flex>
        <FormControl mt="20px">
          <FormLabel>Email</FormLabel>
          <Input
            placeholder="Enter Email"
            name="email"
            onChange={handlechange}
          />
        </FormControl>

        <FormControl mt="20px">
          <FormLabel>Phone Number</FormLabel>
          <Input
            placeholder="Enter Phone Number"
            type="number"
            name="phone"
            onChange={handlechange}
          />
        </FormControl>

        <FormControl mt="20px">
          <FormLabel>Password</FormLabel>
          <InputGroup size="md">
            <Input
              pr="4.5rem"
              type={show ? "text" : "password"}
              placeholder="Enter Your Password"
              name="password"
              onChange={handlechange}
            />
            <InputRightElement width="4.5rem">
              <Button h="1.75rem" size="sm" onClick={handleClick}>
                {show ? "Hide" : "Show"}
              </Button>
            </InputRightElement>
          </InputGroup>
        </FormControl>
        <FormControl mt="20px">
          <FormLabel> Confirm Password</FormLabel>
          <InputGroup size="md">
            <Input
              pr="4.5rem"
              type={passshow ? "text" : "password"}
              placeholder="Enter Your Password"
              name="confirm_password"
              onChange={handlechange}
            />
            <InputRightElement width="4.5rem">
              <Button h="1.75rem" size="sm" onClick={handlePassShowClick}>
                {passshow ? "Hide" : "Show"}
              </Button>
            </InputRightElement>
          </InputGroup>
        </FormControl>
        <Button colorScheme="green" mt="20px" onClick={handleSubmit}>
          {loader ? <Spinner /> : "Save"}
        </Button>
      </Box>
    </Box>
  );
};

export default CreateExecutive;
