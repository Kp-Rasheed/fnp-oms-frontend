import React, { useRef, useState } from "react";
import {
  Button,
  Text,
  Box,
  VStack,
  Icon,
  Container,
  Heading,
  Input,
  useToast,
  HStack,
  Link,
} from "@chakra-ui/react";
import { FaFileCsv } from "react-icons/fa";
import axios from 'axios';

const UploadFileModal = ({ name, type }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
  const toast = useToast();

  const validateFile = (file) => {
    if (!file) return false;
    const validTypes = ['text/csv', 'application/vnd.ms-excel'];
    if (!validTypes.includes(file.type) && !file.name.endsWith('.csv')) {
      toast({
        title: "Invalid file type",
        description: "Please select a CSV file only",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return false;
    }
    return true;
  };

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (validateFile(file)) {
      setSelectedFile(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (validateFile(file)) {
      setSelectedFile(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleSampleFileDownload = () => {
    window.open(`${process.env.REACT_APP_API_URL}/bulk-operations/bulk-samplefile?fileType=${type}`, '_blank');
  }

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      const formData = new FormData();
      formData.append('csvFile', selectedFile);
      let url = `${process.env.REACT_APP_API_URL}/bulk-operations/driver-allocaton`;
      if (type === 'vendor') {
        url = `${process.env.REACT_APP_API_URL}/bulk-operations/vendor-allocaton`;
      }
      if (type === 'status') {
        url = `${process.env.REACT_APP_API_URL}/bulk-operations/order-allocaton`;
      }

      const response = await axios.post(
        url,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            "Authorization": `Bearer ${JSON.parse(sessionStorage.getItem("admintoken"))}`
          },
          responseType: 'blob', // Important for handling file download
        }
      );

      // Check if response status is 207 (Partial Success)
      if (response.status === 207) {
        const blob = new Blob([response.data], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'failed-assignments.csv';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        a.remove();

        toast({
          title: "Partial Success",
          description: "Some records were processed. Downloading failed records...",
          status: "warning",
          duration: 3000,
          isClosable: true,
        });
      } else {
        // Handle complete success
        toast({
          title: "Success",
          description: "File uploaded and processed successfully",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      }

      setSelectedFile(null);
    } catch (error) {
      toast({
        title: "Error",
        description: error.response?.data?.err || "Failed to upload file",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      console.error('Upload error:', error);
    }
  };

  return (
    <Container maxW="container.lg" py={10} >
      <VStack spacing={8} w="full">
        <Heading size="xl" textAlign="center">{name}</Heading>
        <Box
          border="2px dashed"
          borderColor="#7D8035"
          borderRadius="lg"
          p={10}
          bg="grey.50"
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          // cursor="pointer"
          // _hover={{ bg: "blue.100" }}
          w="full"
        // onClick={handleButtonClick}
        >
          <Input
            type="file"
            accept=".csv"
            ref={fileInputRef}
            onChange={handleFileSelect}
            display="none"
          />
          <VStack spacing={6}>
            <Icon as={FaFileCsv} w={20} h={20} color="#7D8035" />
            <Button color={"white"} bgColor={"#7D8035"} size="lg" onClick={handleButtonClick} _hover={{ bg: "#7D8035" }}
            >
              CHOOSE FILE
            </Button>
            <Text color="gray.500">or drop files here</Text>
            <Link fontSize="lg" onClick={handleSampleFileDownload} >
              Download Sample File
            </Link>
            {selectedFile && (
              <Text color="green.500">
                Selected file: {selectedFile.name}
              </Text>
            )}
          </VStack>
        </Box>

        <Button
          color={'white'}
          bgColor={'#7D8035'}
          size="lg"
          w="full"
          maxW="400px"
          _hover={{ bg: "#7D8035" }}
          isDisabled={!selectedFile}
          onClick={handleUpload}
        >
          Upload Now
        </Button>
      </VStack>
    </Container>
  );
};

export default UploadFileModal;
