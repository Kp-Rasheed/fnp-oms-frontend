import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  FormControl,
  FormLabel,
  Input,
  Box,
  Text,
  Image,
  useToast,
  VStack,
  Divider,
  Progress,
  Spinner,
} from "@chakra-ui/react";

const DeliveryImageUpload = ({
  isOpen,
  onClose,
  selectedOrders,
  onConfirm,
  onSuccess,
  title = "Upload Delivery Proof",
}) => {
  const [selectedImages, setSelectedImages] = useState({});
  const [imagePreviews, setImagePreviews] = useState({});
  const [uploading, setUploading] = useState(false);
  const toast = useToast();

  const handleImageChange = (orderId, e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (max 8MB)
      if (file.size > 15 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image under 15MB",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
        return;
      }
      setSelectedImages((prev) => ({ ...prev, [orderId]: file }));
      setImagePreviews((prev) => ({
        ...prev,
        [orderId]: URL.createObjectURL(file),
      }));
    }
  };

  useEffect(() => {
    return () => {
      // Cleanup previews
      Object.values(imagePreviews).forEach(URL.revokeObjectURL);
    };
  }, [imagePreviews]);

  useEffect(() => {
    if (!isOpen) {
      // Revoke all URLs before clearing
      Object.values(imagePreviews).forEach(URL.revokeObjectURL);
      setSelectedImages({});
      setImagePreviews({});
    }
  }, [isOpen]);

  const handleConfirmUploads = async () => {
    setUploading(true);
    const uploadedImageUrls = [];
    const token = JSON.parse(sessionStorage.getItem("dptoken"));

    try {
      for (const [suborderId, file] of Object.entries(selectedImages)) {
        // console.log(`Uploading image for suborder ${suborderId}`);
        const formData = new FormData();
        formData.append("image", file);
        formData.append("suborderId", suborderId);

        const response = await axios.post(
          `${process.env.REACT_APP_API_URL}/images/upload`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 200) {
          uploadedImageUrls.push({
            suborderId,
            imageUrl: response.data.imageUrls[0],
          });
        } else {
          throw new Error(
            response.data.message || "Upload failed for order " + suborderId
          );
        }
      }

      toast({
        title: "Upload successful",
        description: `All Images have been uploaded`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onSuccess && onSuccess(uploadedImageUrls); // Pass data to parent
      onClose();
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: error.message || "Something went wrong",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setUploading(false);
    }
  };

  const requiredUploads =
    selectedOrders?.filter((order) => order.status !== "cancelled") || [];
  const allUploaded =
    requiredUploads.length > 0 &&
    Object.keys(selectedImages).length === requiredUploads.length;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      closeOnOverlayClick={false}
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader borderBottom="1px" borderColor="gray.200" bg="green.50">
          {title}
        </ModalHeader>
        <ModalBody>
          <VStack spacing={4} align="stretch" py={4}>
            <Text fontWeight="medium" color="gray.600">
              Please {title} for the following orders:
            </Text>

            {requiredUploads.map((order) => (
              <Box
                key={order.suborder_id}
                p={4}
                border="1px"
                borderColor="gray.200"
                borderRadius="md"
                bg="white"
              >
                <FormControl isRequired>
                  <FormLabel>
                    Order #{order.suborder_id} - {order.suborder_name}
                  </FormLabel>
                  <Input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={(e) => handleImageChange(order.suborder_id, e)}
                    variant="filled"
                  />  

                  {imagePreviews[order.suborder_id] && (
                    <Box mt={2}>
                      <Text fontSize="sm" color="green.500" mb={1}>
                        Selected: {selectedImages[order.suborder_id].name}
                      </Text>
                      <Image
                        src={imagePreviews[order.suborder_id]}
                        alt={`Preview for order ${order.suborder_id}`}
                        maxH="150px"
                        objectFit="contain"
                        borderRadius="md"
                        border="1px solid"
                        borderColor="gray.200"
                      />
                    </Box>
                  )}
                </FormControl>
              </Box>
            ))}
          </VStack>
        </ModalBody>

        <ModalFooter borderTop="1px" borderColor="gray.200" bg="gray.50">
          <Button
            variant="outline"
            mr={3}
            onClick={onClose}
            isDisabled={uploading}
          >
            Cancel
          </Button>
          <Button
            colorScheme="green"
            onClick={handleConfirmUploads}
            isDisabled={!allUploaded || uploading}
            leftIcon={uploading ? <Spinner size="sm" /> : null}
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default DeliveryImageUpload;
