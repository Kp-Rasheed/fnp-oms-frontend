import React, { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Button,
  Select,
  Box,
  Input,
  FormLabel,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";

const ChangeStatusModal = ({ item, setRefresh }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  const [reasonShow, setReasonShow] = useState(false);
  const [showInput, setShowInput] = useState(false);

  const [status, setStatus] = useState("");
  const [reason, setReason] = useState("");
  const [inputValue, setInputValue] = useState("");

  const handleStatusChange = async () => {
    try {
      const data = {
        reason: reason === "other" ? inputValue : reason,
        status,
        id: item._id,
      };
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/abandoned/change-lead-status`,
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

      if (response.data.responseCode === 0) {
        setRefresh(true);
        onClose();
        toast({
          title: "Statau updateed successfully",
          //  description: "We've created your account for you.",
          status: "success",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
        setStatus();
        setReasonShow(false);
        setShowInput(false);
        setStatus(null);
        setReason("");
        setInputValue("");
      } else {
        toast({
          title: "Please try again!!",
          //  description: "We've created your account for you.",
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
      }
    } catch (error) {
      toast({
        title: "Something went wrong",
        //  description: "We've created your account for you.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      console.log(error);
    }
  };

  const handleClose = () => {
    setReasonShow(false);
    setShowInput(false);
    setStatus(null);
    setReason("");
    setInputValue("");
    onClose();
  };
  return (
    <>
      <Button onClick={onOpen} colorScheme="teal" variant="outline">
        Change Status
      </Button>

      <Modal isOpen={isOpen} onClose={handleClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Change Status</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <FormLabel>Select Status</FormLabel>
            <Box>
              <Select
                mb={4}
                onChange={(e) => {
                  if (e.target.value === "disposed") {
                    setReasonShow(true);
                  } else {
                    setReasonShow(false);
                  }
                  setStatus(e.target.value);
                }}
              >
                <option disabled selected>
                  Select Status
                </option>
                <option
                  disabled={item?.lead_status === "unrecovered"}
                  value={"unrecovered"}
                >
                  Unrecovered
                </option>
                <option
                  disabled={item?.lead_status === "recovered"}
                  value={"recovered"}
                >
                  Recovered
                </option>
                <option
                  disabled={item?.lead_status === "disposed"}
                  value={"disposed"}
                >
                  Disposed
                </option>
              </Select>
            </Box>

            {reasonShow && (
              <>
                <FormLabel>Select Reason</FormLabel>
                <Select
                  mb={4}
                  onChange={(e) => {
                    if (e.target.value === "other") {
                      setShowInput(true);
                    } else {
                      setShowInput(false);
                    }
                    setReason(e.target.value);
                  }}
                >
                  <option value={"No response"}>No response</option>
                  <option value={"Not interested"}>Not interested</option>
                  <option value={"Customer prefers to purchase online"}>
                    Customer prefers to purchase online
                  </option>
                  <option value={"Duplicate lead"}>Duplicate lead</option>
                  <option value={"Test order"}>Test order</option>
                  <option value={"other"}>Other</option>
                </Select>
              </>
            )}

            {showInput && (
              <>
                <FormLabel requiredIndicator>Enter the reason</FormLabel>
                <Input
                  placeholder="Enter the reason"
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </>
            )}
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="teal"
              mr={3}
              onClick={() => handleStatusChange()}
            >
              Save
            </Button>
            <Button colorScheme="red" onClick={handleClose}>
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default ChangeStatusModal;
