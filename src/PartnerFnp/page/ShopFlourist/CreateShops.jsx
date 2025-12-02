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
  FormControl,
  FormLabel,
  Input,
  useToast,
  Spinner,
  Radio,
  RadioGroup,
  Stack,
} from "@chakra-ui/react";
import { setToast } from "../../../Fucntions/Toastfunction";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CreateShops = ({ isOpen, onClose, fetch, setFetch }) => {
  const id = JSON.parse(sessionStorage.getItem("id"));
  const toast = useToast();
  const [role, setRole] = useState(null);
  const [shopdetails, setShopDetails] = useState({
    name: "",
    phone: "",
    role,
    password: "",
    confirm_password: "",
    created_at: new Date(),
  });
  const navigate = useNavigate();
  console.log(shopdetails, "details");
  console.log(role, "role");

  function handleCreateShops(e) {
    const { name, value } = e.target;
    if(value.length>35){
      let newarr = e.target.value.split("");
      newarr.pop();
      e.target.value = newarr.join("");
    }
    if (value.charAt(0) === " ") {
      // Remove the first character (space)
      e.target.value = value.slice(1);
      return;
    }
    // Check if the first character is a space
    const regex = `[/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/]`;
    let regexval = regex.split("");

    if (name === "name") {
      if (regexval.includes(e.nativeEvent.data)) {
        let newarr = e.target.value.split("");
        newarr.pop();
        e.target.value = newarr.join("");
      }
    }

    setShopDetails({
      ...shopdetails,
      [name]: value,
    });
  }

  const [createloader, setCreateLoader] = useState(false);
  function handleShopCreateHitApi() {
    if (shopdetails.password !== shopdetails.confirm_password) {
      setToast(toast, "Password don't match", "", "info");
      return;
    }
    if (!shopdetails.password || !shopdetails.confirm_password) {
      setToast(toast, "Please Enter Passsword", "", "info");
      return;
    }
    if (createloader) {
      return;
    }
    setCreateLoader(true);
    const headers = {
      Authorization: `Bearer ${JSON.parse(
        sessionStorage.getItem("partnertoken")
      )}`,
    };
    axios({
      method: "POST",
      url: `${process.env.REACT_APP_API_URL}/baker/create`,
      data: {
        name: shopdetails.name,
        role: shopdetails.role,
        phone: shopdetails.phone,
        partner_id: id,
        password: shopdetails.password,
        created_at: new Date(),
      },
      headers,
    })
      .then((r) => {
        console.log(r.data);
        setCreateLoader(false);
        if (r.data.err) {
          setToast(toast, `${r.data.err}`, "", "error");
        }
        if (r.data.success) {
          setToast(toast, `${r.data.success}`, "", "success");
          onClose();
          setFetch(!fetch);
        }
        setShopDetails({
          name: "",
          phone: "",
          role,
          password: "",
          confirm_password: "",
          created_at: new Date(),
        });
        setRole(null);
      })
      .catch((err) => {
        setCreateLoader(false);
        if (err.response.data.err === "Invalid token") {
          sessionStorage.removeItem("partnertoken");
          navigate("partner/login");
          return;
        }
        setToast(toast, `${err.response.data.err}`, "", "error");
      });
  }
  return (
    <Modal closeOnOverlayClick={false} isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader fontFamily="NexaText-Trial-bold" color="gray">
          Create Shops
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody color="gray.500">
          <FormControl mb="10px">
            <FormLabel>Enter Name</FormLabel>
            <Input
              placeholder="Enter Name"
              name="name"
              onChange={handleCreateShops}
            />
          </FormControl>

          <FormControl mb="10px">
            <FormLabel>Enter Phone</FormLabel>
            <Input
              placeholder="Enter Phone"
              name="phone"
              type="number"
              onChange={handleCreateShops}
            />
          </FormControl>

          <FormControl mb="10px">
            <FormLabel>Enter Password</FormLabel>
            <Input
              placeholder="Enter password"
              name="password"
              onChange={handleCreateShops}
            />
          </FormControl>

          <FormControl mb="10px">
            <FormLabel>Confirm Password</FormLabel>
            <Input
              placeholder="Enter password"
              name="confirm_password"
              onChange={handleCreateShops}
            />
          </FormControl>
          <FormControl mb="10px">
            <FormLabel>Role </FormLabel>
            <RadioGroup
              onChange={(e) => {
                console.log(e);
                setRole(e);
                let obj = { ...shopdetails };
                obj.role = e;
                setShopDetails(obj);
              }}
              value={role}
            >
              <Stack direction="row" gap="20px">
                <Radio value="cakes" size="lg">
                  Bakery
                </Radio>
                <Radio value="mixed_types" size="lg">
                  Non Bakery
                </Radio>
              </Stack>
            </RadioGroup>
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button
            color="#A1BE28"
            variant="outline"
            border="1px solid #A1BE28"
            mr={3}
            onClick={onClose}
          >
            Close
          </Button>
          <Button
            bg="#A1BE28"
            color="white"
            _hover={{
              bg: "white",
              color: "#A1BE28",
              border: "1px solid #A1BE28",
            }}
            onClick={handleShopCreateHitApi}
          >
            {createloader ? <Spinner /> : "Save"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CreateShops;
