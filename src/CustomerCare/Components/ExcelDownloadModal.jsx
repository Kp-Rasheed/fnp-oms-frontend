import React, { useEffect, useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Input,
  Button,
  Box,
  Flex,
  Text,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { AiOutlineDownload } from "react-icons/ai";

const ExcelDownloadModal = ({ downloadData, setDownloadData }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleSave = () => {
    setDownloadData({
      startDate,
      endDate,
    });
  };

  const handleRemove = () => {
    setStartDate(null);
    setEndDate(null);

    // setDownloadData({});
  };
  return (
    <>
      <Button
        onClick={onOpen}
        variant={"ghost"}
        leftIcon={<AiOutlineDownload fontSize="20px" color="gray" />}
      >
        Download CSV
      </Button>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Download CSV</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              {/* Date Range Picker */}
              <Box>
                <Text fontWeight="bold" mb={4}>
                  Select Date Range
                </Text>
                <Flex justifyContent={"space-between"}>
                  <Box border={"1px solid black"}>
                    <DatePicker
                      selected={startDate}
                      onChange={(date) => setStartDate(new Date(date))}
                      selectsStart
                      startDate={startDate}
                      maxDate={new Date()} // Disables future dates
                      endDate={endDate}
                      placeholderText="Start Date"
                      customInput={<Input />}
                    />
                  </Box>
                  <Box border={"1px solid black"}>
                    <DatePicker
                      selected={endDate}
                      onChange={(date) => setEndDate(new Date(date))}
                      selectsEnd
                      startDate={startDate}
                      maxDate={new Date()}
                      minDate={new Date(startDate)} // Disables future dates
                      endDate={endDate}
                      placeholderText="End Date"
                      customInput={<Input />}
                      disabled={!startDate}
                    />
                  </Box>
                </Flex>
              </Box>

              {/* Save Button */}
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="green"
              mr={3}
              onClick={() => {
                handleSave();
                onClose();
              }}
            >
              Apply
            </Button>

            <Button
              colorScheme="gray"
              mr={3}
              onClick={() => {
                handleRemove();
                onClose();
              }}
            >
              Clear
            </Button>

            <Button
              colorScheme="red"
              onClick={() => {
                onClose();
                setStartDate(null);
                setEndDate(null);
              }}
            >
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default ExcelDownloadModal;
