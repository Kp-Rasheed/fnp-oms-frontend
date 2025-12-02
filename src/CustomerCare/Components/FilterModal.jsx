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
  RangeSlider,
  RangeSliderTrack,
  RangeSliderFilledTrack,
  RangeSliderThumb,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoFilterSharp } from "react-icons/io5";
import { useNavigate, useSearchParams } from "react-router-dom";

const FilterModal = ({ filters, setFilters }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [priceRange, setPriceRange] = useState([0, 0]); // Default price range
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    const urlStart = searchParams.get("startDate");
    const urlEnd = searchParams.get("endDate");
    const urlStartPrice = searchParams.get("startPrice");
    const urlEndPrice = searchParams.get("endPrice");

    if (urlStart) setStartDate(new Date(urlStart));
    if (urlEnd) setEndDate(new Date(urlEnd));
    if (urlStartPrice || urlEndPrice)
      setPriceRange([Number(urlStartPrice || 0), Number(urlEndPrice || 0)]);
  }, [searchParams]);

  const handleSave = () => {
    const newFilters = {
      startDate: startDate ?  new Date(startDate.setHours(23, 59, 59, 999)) : null,
      endDate: endDate ? new Date(endDate.setHours(23, 59, 59, 999)) : null,
      startPrice: priceRange[0],
      endPrice: priceRange[1],
    };

    setFilters(newFilters);

    const location = window.location;
    const currentParams = new URLSearchParams(location.search);

    const status = currentParams.get("status");
    const lead_status = currentParams.get("lead_status");

    const finalParams = new URLSearchParams();

    if (status) finalParams.set("status", status);
    if (lead_status) finalParams.set("lead_status", lead_status);

    Object.entries(newFilters).forEach(([key, val]) => {
      if (val !== null && val !== "") {
        finalParams.set(key, val);
      }
    });

    const finalQuery = finalParams.toString();
    navigate(`?${finalQuery}`);
  };

  const handleRemove = () => {
    setStartDate(null);
    setEndDate(null);
    setPriceRange([0, 0]);

    setFilters({});
  };
  return (
    <>
      <Button
        onClick={onOpen}
        variant={"ghost"}
        leftIcon={<IoFilterSharp fontSize="20px" color="gray" />}
      >
        Filters
      </Button>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Apply Filters</ModalHeader>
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

              {/* Price Range Slider */}
              <Box w="full">
                <Text fontWeight="bold">Select Price Range</Text>
                <RangeSlider
                  min={0}
                  max={500}
                  step={10}
                  defaultValue={priceRange}
                  onChangeEnd={(val) => setPriceRange(val)}
                >
                  <RangeSliderTrack>
                    <RangeSliderFilledTrack />
                  </RangeSliderTrack>
                  <RangeSliderThumb index={0} />
                  <RangeSliderThumb index={1} />
                </RangeSlider>
                <Text>
                  Price: {priceRange[0]} - {priceRange[1]}
                </Text>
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
              Remove Filters
            </Button>

            <Button colorScheme="red" onClick={onClose}>
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default FilterModal;
