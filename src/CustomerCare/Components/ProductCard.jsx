import {
  Box,
  Button,
  Divider,
  Flex,
  Heading,
  Image,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useToast,
} from "@chakra-ui/react";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import ChangeStatusModal from "./ChangeStatusModal";
import TimeLine from "./TimeLine";
import { MdKeyboardBackspace } from "react-icons/md";

const ProductCard = () => {
  const { id } = useParams();

  const toast = useToast();

  const [abandonedOrder, setAbandonedOrder] = useState();
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(false);
  const getAbandonedDetails = async () => {
    try {
      const details = await axios.get(
        `${process.env.REACT_APP_API_URL}/abandoned/abandoned-checkout/${id}`,
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              sessionStorage.getItem("customerCareToken")
            )}`,
          },
        }
      );
      setAbandonedOrder(details.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const openCheckoutPage = (url) => {
    if (!url) {
      return;
    }
    window.open(url, "_blank").focus();
  };

  useEffect(() => {
    getAbandonedDetails();
    setRefresh(false);
  }, [id, refresh]);

  const sendEmailToCustomer = async () => {
    if (
      !abandonedOrder?.customer_details?.id ||
      abandonedOrder.customer_details.id === "undefined"
    ) {
      toast({
        title: "Customer Id is missing",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
      return;
    }
    try {
      setLoading(true);
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/abandoned/trigger-email`,
        {
          customer_id: abandonedOrder?.customer_details?.id,
          status: abandonedOrder.checkout_status,
        },
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(
              sessionStorage.getItem("customerCareToken")
            )}`,
          },
        }
      );

      if (response.data.responseCode === 0) {
        toast({
          title: "Email sent to customer successfully",
          // description: "We've created your account for you.",
          status: "success",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
        setLoading(false);
      } else if (response.data.responseCode === 1) {
        toast({
          title: response?.data?.errors[0].message || "Please try again later",
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error(
        "Error sending email:",
        error.response ? error.response.data : error.message
      );
      toast({
        title: "Something went wrong",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
    }
  };

  const navigate = useNavigate();

  return (
    <Box bg="#F7F3EE" p={10}>
      <Flex mb={7}>
        <Button
          onClick={() => navigate(-1)}
          variant="outline"
          padding="10px"
          color="black"
          border="1px solid grey"
        >
          <MdKeyboardBackspace fontSize="30px" />
        </Button>
      </Flex>
      <Flex>
        <Box bg="white" p={6} borderRadius="md" w="70%">
          <Flex justifyContent={"space-between"}>
            <Box
              p={2}
              bg={
                abandonedOrder?.checkout_status === "ABC"
                  ? "#E8FA2A"
                  : abandonedOrder?.checkout_status === "PNI"
                  ? "#21E347"
                  : "#DE2777"
              }
              borderRadius="md"
              mb={4}
            >
              <Text fontWeight="bold" color="white">
                {abandonedOrder?.checkout_status === "ABC"
                  ? "Abandoned Cart"
                  : abandonedOrder?.checkout_status === "PNI"
                  ? "Payment not initiated "
                  : "Payment not confirmed"}
              </Text>
            </Box>
            <Heading size="md" mb={2}>
              {abandonedOrder?.abandoned_id}
            </Heading>
          </Flex>

          {/* Custpmer Details */}
          <Flex justifyContent={"space-between"}>
            <Box
              p={4}
              borderWidth={1}
              borderRadius="md"
              mb={4}
              textAlign={"left"}
            >
              <Text fontWeight="bold" mb={"10px"}>
                Customer Deatils
              </Text>
              <Text>
                Name: {abandonedOrder?.customer_details?.first_name}{" "}
                {abandonedOrder?.customer_details?.last_name}
              </Text>
              <Text>Email: {abandonedOrder?.customer_details?.email}</Text>
              <Text>Phone: {abandonedOrder?.customer_details?.mobile}</Text>
            </Box>

            <Box
              p={4}
              borderWidth={1}
              borderRadius="md"
              mb={4}
              textAlign={"left"}
            >
              <Text fontWeight="bold" mb={"10px"}>
                Last Order Details
              </Text>
              <Text>
                Past Order Count:{" "}
                {abandonedOrder?.customer_details?.orders_count || 0}
              </Text>
              <Text>
                Total Spent:{" "}
                {abandonedOrder?.customer_details?.total_spent || 0}
              </Text>
              <Text>
                Past Order:{" "}
                {abandonedOrder?.customer_details?.last_order_name || null}
              </Text>
            </Box>
          </Flex>

          {/* Product Table */}
          <Table variant="simple" size="sm" mt={"20px"}>
            <Thead>
              <Tr>
                <Th>Image</Th>
                <Th>Product</Th>
                <Th>SKU</Th>
                <Th>Price</Th>
                <Th>Quantity</Th>
                <Th>Total</Th>
              </Tr>
            </Thead>
            <Tbody>
              {abandonedOrder?.line_items?.map((product, index) => {
                return (
                  <Tr key={index}>
                    <Td>
                      <Image
                        boxSize="100px"
                        objectFit="cover"
                        src={
                          product.product?.variant?.image?.src ||
                          product.product?.image ||
                          "https://cdn.shopify.com/s/files/1/0684/7433/9577/files/godiva-kiss-roses-for-her_2_256x256.jpg?v=1738914677"
                        }
                        alt="Dan Abramov"
                      />
                    </Td>
                    <Td>{product?.product?.title}</Td>
                    <Td>{product?.sku}</Td>
                    <Td>{product?.variant?.price}</Td>
                    <Td>{product?.quantity}</Td>
                    <Td>{product?.variant?.price}</Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>

          {/* Price Summary */}
          <Box textAlign="right" mt={4}>
            <Text>
              Subtotal:{" "}
              <strong>{abandonedOrder?.payment_details?.subtotal_price}</strong>
            </Text>
            <Text>
              Line Item Price:{" "}
              <strong>
                {abandonedOrder?.payment_details?.total_line_items_price}
              </strong>
            </Text>
            <Text>
              Shipping:{" "}
              <strong>
                {Number(abandonedOrder?.payment_details?.total_price) -
                  Number(
                    abandonedOrder?.payment_details?.total_line_items_price
                  )}
              </strong>
            </Text>
            <Text>
              Discount:{" "}
              <strong>{abandonedOrder?.payment_details?.total_discount}</strong>
            </Text>
            <Text fontWeight="bold">
              Total: {abandonedOrder?.payment_details?.total_price}
            </Text>
          </Box>
          <Text textAlign="left" mt={6} ml={4}>
            Gift Message :{abandonedOrder?.gift_message}
          </Text>

          {/* Address Section */}
          <Flex mt={6} gap={6}>
            <Box
              flex={1}
              p={4}
              borderWidth={1}
              borderRadius="md"
              textAlign={"left"}
            >
              <Text fontWeight="bold">Billing Address</Text>
              <Text>
                {abandonedOrder?.billing_address?.firstName}
                {abandonedOrder?.billing_address?.lastName}
              </Text>
              <Text>{abandonedOrder?.billing_address?.address1}</Text>
              <Text>{abandonedOrder?.billing_address?.address2}</Text>
              <Text>
                {abandonedOrder?.billing_address?.city},
                {abandonedOrder?.billing_address?.country}
              </Text>
              <Text>
                <Text>Phone: {abandonedOrder?.billing_address?.phone}</Text>
              </Text>
            </Box>
            <Box
              flex={1}
              p={4}
              borderWidth={1}
              borderRadius="md"
              textAlign={"left"}
            >
              <Text fontWeight="bold">Shipping Address</Text>
              <Text>
                {abandonedOrder?.shipping_address?.firstName}
                {abandonedOrder?.shipping_address?.lastName}
              </Text>
              <Text>{abandonedOrder?.shipping_address?.address1}</Text>
              <Text>{abandonedOrder?.shipping_address?.address2}</Text>
              <Text>
                {abandonedOrder?.shipping_address?.city},
                {abandonedOrder?.shipping_address?.country}
              </Text>
              <Text>
                <Text>Phone: {abandonedOrder?.shipping_address?.phone}</Text>
              </Text>
            </Box>
          </Flex>

          {/* Place Order Button */}
          <Button
            colorScheme="orange"
            width="full"
            mt={4}
            onClick={() => {
              openCheckoutPage(abandonedOrder?.payment_details?.checkout_url);
            }}
          >
            Place Order
          </Button>
        </Box>

        {/* Payment Summary */}
        <Box bg="white" p={6} borderRadius="md" w="35%" ml={6}>
          <Box
            p={4}
            bg={
              abandonedOrder?.lead_status === "disposed"
                ? "red"
                : abandonedOrder?.lead_status === "recovered"
                ? "green"
                : "orange"
            }
            borderRadius="md"
            mb={4}
          >
            <Text fontWeight="bold" color="white">
              {abandonedOrder?.lead_status?.toUpperCase()}
            </Text>
          </Box>
          <ChangeStatusModal item={abandonedOrder} setRefresh={setRefresh} />
          <Divider mb={4} />
          {/* <Button
            isLoading={loading}
            colorScheme="orange"
            width="full"
            onClick={() => sendEmailToCustomer()}
          >
            Send Payment Link
          </Button> */}

          <Button
            isLoading={loading}
            colorScheme="orange"
            width="full"
            onClick={() => {
              navigator.clipboard.writeText(
                abandonedOrder?.payment_details?.checkout_url
              );
              toast({
                title: "Payment link copied!",
                status: "success",
                duration: 3000,
                isClosable: true,
                position: "top",
              });
            }}
          >
            Copy Payment Link
          </Button>

          <Divider mb={4} />

          <TimeLine abandonedOrder={abandonedOrder} />
        </Box>
      </Flex>
    </Box>
  );
};

export default ProductCard;
