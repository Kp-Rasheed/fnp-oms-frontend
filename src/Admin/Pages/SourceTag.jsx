import React, { useEffect, useState } from "react";
// import Accordincatlog from "../Components/Accordincatlog";
import { Box, Button, Heading, useDisclosure } from "@chakra-ui/react";
import axios from "axios";
import { Table, Thead, Tbody, Tr, Th, Td } from "@chakra-ui/react";
import { MdModeEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { IoIosAdd } from "react-icons/io";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
} from "@chakra-ui/react";
import {
  FormControl,
  FormLabel,
  Input,
  Switch,
  useToast,
} from "@chakra-ui/react";

const SourceTag = () => {
  const [tags, setTags] = useState([]);
  const [tagLoader, setTagLoader] = useState(false);

  const toast = useToast();

  const [tagName, setTagName] = useState("");
  const [isRequired, setIsRequired] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [value, setValue] = useState("");

  const [updatedId, setUpdatedId] = useState("");

  const { isOpen, onOpen, onClose } = useDisclosure();

  const getAlltags = async () => {
    try {
      const tags = await axios.get(`${process.env.REACT_APP_API_URL}/tag`);

      console.log(tags);
      setTags(tags.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleTagNameChange = (e) => {
    const input = e.target.value;
    setTagName(input);
    setValue(input.toLowerCase().replace(/\s+/g, "_")); // Replace spaces with underscores
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!tagName.trim()) {
      alert("Tag Name is mandatory");
      return;
    }

    // API call to save the data
    try {
      let response;
      if (!updatedId) {
        const url = `${process.env.REACT_APP_API_URL}/tag`;
        response = await axios.post(url, {
          tagName,
          value: value,
          isInput: isRequired,
          isDisabled,
          value,
        });
      } else {
        const url = `${process.env.REACT_APP_API_URL}/tag/${updatedId}`;
        response = await axios.patch(url, {
          tagName,
          value: value,
          isInput: isRequired,
          isDisabled,
          value,
        });
      }

      toast({
        position: "top",
        title: "Tag Saved",
        description: `Tag saved successfully! `,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
      onClose();
      setTagName("");
      setValue("");
      setIsRequired(false);
      setIsDisabled(false);
      setUpdatedId("");
      getAlltags();
      console.log(response.data);
    } catch (error) {
      console.error("Error saving tag:", error);
      alert("Error saving tag!");
    }
  };

  const handleEditForm = async (id) => {
    try {
      setUpdatedId(id);
      const tagData = await axios.get(
        `${process.env.REACT_APP_API_URL}/tag/${id}`
      );
      console.log(tagData, "tag data here");
      setIsDisabled(tagData.data.data.isDisabled);
      setTagName(tagData.data.data.tagName);
      setValue(tagData.data.data.value);
      setIsRequired(tagData.data.data.isInput);
      onOpen();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteForm = async (id) => {
    try {
      const tagData = await axios.delete(
        `${process.env.REACT_APP_API_URL}/tag/${id}`
      );
      toast({
        position: "top",
        title: "Tag Saved",
        description: `Tag saved successfully! `,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
      getAlltags();
    } catch (error) {
      console.log(error);
      toast({
        position: "top",
        title: "Error Occured",
        description: `Something went wrong `,
        status: "error",
        duration: 2000,
        isClosable: true,
      });
    }
  };

  useEffect(() => {
    getAlltags();
  }, [toast]);

  return (
    <>
      <Box width="100%">
        <Heading>Add Global Tags</Heading>
        <Box>
          <Box display={"flex"} justifyContent={"end"}>
            <Button
              onClick={onOpen}
              leftIcon={<IoIosAdd />}
              colorScheme="blue"
              variant="solid"
            >
              Add Tag
            </Button>
          </Box>

          <Box
            backgroundColor="white"
            borderRadius="7px"
            color="black"
            mt="20px"
            width="95%"
            marginLeft={"30px"}
            boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
          >
            <Table>
              <Thead>
                <Tr>
                  <Th>Tag</Th>
                  <Th>Input Field</Th>
                  <Th>Disabled</Th>
                  <Th>Edit</Th>
                  <Th>Delete</Th>
                </Tr>
              </Thead>
              <Tbody>
                {tags.map((x) => {
                  return (
                    <Tr>
                      <Td>{x.tagName}</Td>
                      <Td>{x.isInput ? "Yes" : "No"}</Td>
                      <Td>{x.isDisabled ? "Yes" : "No"}</Td>
                      <Td
                        cursor={"pointer"}
                        onClick={() => handleEditForm(x._id)}
                      >
                        <MdModeEdit />
                      </Td>
                      <Td
                        cursor={"pointer"}
                        onClick={() => handleDeleteForm(x._id)}
                      >
                        <MdDelete />
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          </Box>
        </Box>
      </Box>

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add New Tag</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <FormControl mb="4" isRequired>
              <FormLabel>Tag Name</FormLabel>
              <Input
                type="text"
                value={tagName}
                onChange={handleTagNameChange}
                placeholder="Enter tag name"
              />
            </FormControl>

            {/* Value Field (Disabled) */}
            <FormControl mb="4">
              <FormLabel>Value</FormLabel>
              <Input
                type="text"
                value={value}
                isDisabled
                placeholder="Value auto-generated from Tag Name"
              />
            </FormControl>

            {/* Required Input Field Switch */}
            <FormControl display="flex" alignItems="center" mb="4">
              <FormLabel mb="0">Required Input Field</FormLabel>
              <Switch
                isChecked={isRequired}
                onChange={() => setIsRequired(!isRequired)}
                colorScheme="blue"
                size="lg"
              />
            </FormControl>

            {/* Disable Tag Switch */}
            <FormControl display="flex" alignItems="center" mb="4">
              <FormLabel mb="0">Disable Tag</FormLabel>
              <Switch
                isChecked={isDisabled}
                onChange={() => setIsDisabled(!isDisabled)}
                colorScheme="blue"
                size="lg"
              />
            </FormControl>

            {/* Submit Button */}
            <Button
              type="button"
              colorScheme="blue"
              width="100%"
              mt="4"
              size="lg"
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </ModalBody>

          {/* <ModalFooter>
            <Button colorScheme="blue" mr={3} onClick={onClose}>
              Close
            </Button>
            <Button variant="ghost">Secondary Action</Button>
          </ModalFooter> */}
        </ModalContent>
      </Modal>
    </>
  );
};

export default SourceTag;
