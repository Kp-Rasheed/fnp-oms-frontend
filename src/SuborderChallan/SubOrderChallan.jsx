import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Divider,
  Td,
  Flex,
  Image,
  Text,
  Spinner,
} from "@chakra-ui/react";
import COD from "../images/COD.png";
import urgentLogo from "../images/urgent_logo.jpg";
import thirtyMinPicture from "../images/30minDelivery.png";
import midnightStamp from "../images/midnightStamp.png";
import oneHourDeliveryPicture from "../images/oneHourDelivery.png";
import "./print.css";
import axios from "axios";
import fnp_logo from "../images/fnp_logo.jpg";
import Barcode from "react-barcode";

const SubOrderChallan = ({ data, index }) => {
  const [lineItemforShipping, setLinItemForShipping] = useState([]);
  const parentItem = data?.line_items?.find(
    (item) => item.id?.toString() === data?.line_item_id
  );

  const [productCidData, setProductCidData] = useState([]);

  const isArabic = (text) => /[\u0600-\u06FF\u0750-\u077F]/.test(text);

  console.log(data, "data here for challan");
  let [urgentShippingMethods, SeturgentShippingMethods] = useState([]);

  const [orderDataFromShopify, setOrderDataFromShopify] = useState(0);
  const isInitialMount = useRef(true);

  const [priceloader, setPriceLoader] = useState(false);

  const [isUrgent, setIsUrgent] = useState(false);
  async function forGettingOrderLineItem() {
    if (priceloader) {
      return;
    }
    setPriceLoader(true);
    let headers;
    if (sessionStorage.getItem("admintoken")) {
      headers = {
        Authorization: `Bearer ${JSON.parse(
          sessionStorage.getItem("admintoken")
        )}`,
      };
      try {
        let dataforchallan = await axios.get(
          `${process.env.REACT_APP_API_URL}/order/read/${data?.parent_id}`,
          { headers }
        );
        // console.log(data.data, "challandata");
        let line_item = dataforchallan?.data.line_items.filter(
          (k) => k.fulfillable_quantity !== 0 && !k.variant_id
        );
        setLinItemForShipping(line_item);
        // console.log(line_item, "item in challan");
        setPriceLoader(false);
      } catch (err) {
        console.log(err, "error inchallan");
        setPriceLoader(false);
      }
    } else if (sessionStorage.getItem("partnertoken")) {
      headers = {
        Authorization: `Bearer ${JSON.parse(
          sessionStorage.getItem("partnertoken")
        )}`,
      };
      try {
        let dataforchallan = await axios.get(
          `${process.env.REACT_APP_API_URL}/order/partnerread/${data?.parent_id}`,
          { headers }
        );
        // console.log(data.data, "challandata");
        let line_item = dataforchallan?.data.line_items.filter(
          (k) => k.fulfillable_quantity !== 0 && !k.variant_id
        );
        setLinItemForShipping(line_item);
        // console.log(line_item, "item in challan");
        setPriceLoader(false);
      } catch (err) {
        console.log(err, "error inchallan");
        setPriceLoader(false);
      }
    }
  }
  const codpicture =
    orderDataFromShopify?.financial_status !== "paid" &&
    data?.payment_gateway_names.includes("Cash on Delivery (COD)");

 const isPaid = orderDataFromShopify.financial_status;
 const paymentGatewayNames = orderDataFromShopify?.payment_gateway_names || [];

  function extractObjdata(obj) {
    let valuesArray = [];
    let newobj = {
      first_name: obj.first_name + " " + obj.last_name,
      address1: obj.address1,
      address2: obj.address2,
      city: obj.city,
      country: obj.country,
      phone: obj.phone,
    };

    for (let key in newobj) {
      if (newobj.hasOwnProperty(key)) {
        valuesArray.push(newobj[key]);
      }
    }

    return valuesArray;
  }
  const address =
    typeof data.shipping_address === "string"
      ? data?.shipping_address?.split(",").map((item, i) => item)
      : typeof data.shipping_address === "object"
      ? extractObjdata(data.shipping_address)
      : null;
  const orderdate = new Date(
    data?.created_at?.split("T")[0]
  )?.toLocaleDateString("en-GB");
  let delivery_dd =
    (data?.to_be_shipped_on &&
      [...data?.to_be_shipped_on?.trim()?.split("-")]?.reverse()) ||
    null;
  const deliverydate = delivery_dd?.join("/");
  const timeSlot = data?.time_slot;
  const sendername = data?.sender_name || "";
  const message = parentItem?.properties?.find(
    (prop) => prop.name.trim().toLowerCase() === "_message"
  )?.value;
  const shipping = data?.shipping_method;
  let greetings_message = data?.gift_message;
  let dataForTable = data?.line_items
    // .filter((k) => k.fulfillable_quantity !== 0)
    .map((item) => {
      let prop = null;
      let value = item?.properties.find(
        (k) => k.name.toString().trim() === "_product_description"
      )?.value;
      if (value !== "null") {
        prop = item?.properties.find(
          (k) => k.name.toString().trim() === "_product_description"
        )?.value;
      }
      return {
        quantity: item?.current_quantity ?? item?.quantity,
        message: item?.properties.filter(
          (property) => property.name.trim() === "_message"
        )[0]?.value,
        image: item?.properties.filter(
          (k) => k.name.toString().trim() === "_product_image"
        )[0]?.value,
        name: item.name,
        description: prop,
        image_prod: item?.properties.filter(
          (property) => property.name.trim() === "_imagesUrl"
        )[0]?.value,
        variant_id: item?.variant_id,
      };
    });
  // console.log(dataForTable, "datatbale");

  const getShippingDiscountAmount = (orderDataFromShopify) => {
    if (Array.isArray(orderDataFromShopify.discount_codes)) {
      const shippingDiscount = orderDataFromShopify.discount_codes.find(
        (discount) => discount.type === "shipping"
      );

      if (shippingDiscount) {
        return shippingDiscount.amount;
      }
    }

    // Return 0 or any other default value if no shipping discount is found
    return 0;
  };

  const checkShippingPriceValidate = () => {
    let subTotal = null;
    let shippingMethod = null;

    // Iterate over all line items to find the required properties
    for (const item of data.line_items) {
      const subTotalProperty = item.properties.find(
        (x) => x.name === "_subTotal"
      );
      const shippingMethodProperty = item.properties.find(
        (x) => x.name === "_shipping_method"
      );

      // Assign values if found
      if (subTotalProperty) {
        subTotal = parseFloat(subTotalProperty.value); // Convert to a number
      }
      if (shippingMethodProperty) {
        shippingMethod = shippingMethodProperty.value;
      }

      // If both are found, no need to continue searching
      if (subTotal !== null && shippingMethod !== null) {
        break;
      }
    }

    // Check the condition
    return subTotal > 250 && shippingMethod === "Standard Delivery";
  };

  const calculatePrice = () => {
    let totalCommonPrice = 0;
    const isFirstOrder = checkItsFirstOrNot(data.suborder_name);
    const shippingDiscount = getShippingDiscountAmount(orderDataFromShopify);

    orderDataFromShopify?.line_items?.forEach((item1) => {
      const isMatching = data?.line_items.some(
        (item2) => item2.id === item1.id
      );

      const totalDiscount = item1.discount_allocations?.reduce(
        (acc, discount) => acc + Number(discount.amount),
        0
      );

      if (isMatching) {
        const finalPrice =
          Number(item1.price) * Number(item1.current_quantity) - totalDiscount || 0;
        totalCommonPrice += finalPrice;
      }
    });

    if (isFirstOrder) {
      totalCommonPrice += Number(data.shipping_charges) || 0;
      totalCommonPrice -= shippingDiscount || 0;
      //to remove the shipping charges for standard delivery uncomment this
      // const isShipping = checkShippingPriceValidate();

      // console.log(isShipping, "shipping price here");
      // if (!isShipping) {
      //   totalCommonPrice += Number(data.shipping_charges) || 0;
      //   totalCommonPrice -= shippingDiscount || 0;
      // }
    }

    return totalCommonPrice.toFixed(2);
  };

  const getTotalPriceForChallan = async () => {
    setPriceLoader(true);
    try {
      const orderResponse = await axios.get(
        `${process.env.REACT_APP_API_URL}/suborder/challan_data/${data.parent_id}`
      );
      const orderData = orderResponse?.data?.order;
      console.log("shopify order data", orderData);
      setOrderDataFromShopify(orderData);
      setPriceLoader(false);
    } catch (error) {
      console.error("Error fetching order data:", error);
      setPriceLoader(false);
    }
  };

  useEffect(() => {
    getTotalPriceForChallan();
  }, [data]);

  function checkItsFirstOrNot(name) {
    let k = name.split("_");
    let m = k.slice(-1);
    if (m[0] === "1") {
      return true;
    } else {
      return false;
    }
  }

  useEffect(() => {
    // calculatePrice();
    forGettingOrderLineItem();
    getShippingMethodsOfUrgentStamp();
    fetchShippingDetails(data?.shipping_id);
  }, [data]);

  // console.log(data, "data");

  const checkUrgentStatus = () => {
    const shipping_method = data.shipping_method;
    const isUrgentTime = urgentShippingMethods.includes(shipping_method);

    if (isUrgentTime) {
      setIsUrgent(true);
    } else {
      setIsUrgent(false);
    }
  };

  useEffect(() => {
    checkUrgentStatus();
  }, [timeSlot, urgentShippingMethods]);

  let [urgentLoader, setUrgentLoader] = useState(false);
  function getShippingMethodsOfUrgentStamp() {
    if (urgentLoader) return;
    setUrgentLoader(true);
    axios({
      method: "GET",
      url: `${process.env.REACT_APP_API_URL}/shipping/read/urgent_stamp`,
    })
      .then((r) => {
        console.log(r.data.shipping_methods, "result by shipping");
        SeturgentShippingMethods(r.data.shipping_methods);
        setUrgentLoader(false);
      })
      .catch((err) => {
        console.log(err);
        setUrgentLoader(false);
      });
  }

  const [shippingDetails, setShippingDetails] = useState(null);
  const isUrgentStamp = shippingDetails?.delivery_stamps && shippingDetails?.urgent_stamp;
  const isThirtyMinDelivery = shippingDetails?.delivery_stamps && shippingDetails?.isThirtyMinDelivery;
  const isOneHourDelivery = shippingDetails?.delivery_stamps && shippingDetails?.isOneHourDelivery;
  const isMidnightDelivery = shippingDetails?.delivery_stamps && shippingDetails?.isMidnightDelivery;

  const fetchShippingDetails = async (id) => {
    try {
      const adminToken = sessionStorage.getItem("admintoken");
      const partnerToken = sessionStorage.getItem("partnertoken");

      let headers = {};
      let endpoint = "";

      if (adminToken) {
        headers = {
          Authorization: `Bearer ${JSON.parse(adminToken)}`,
        };
        endpoint = `${process.env.REACT_APP_API_URL}/shipping/read/${id}`;
      } else if (partnerToken) {
        headers = {
          Authorization: `Bearer ${JSON.parse(partnerToken)}`,
        };
        endpoint = `${process.env.REACT_APP_API_URL}/shipping/partner/read/${id}`;
      } else {
        throw new Error("No valid token found");
      }

      const response = await axios.get(endpoint, { headers });
      setShippingDetails(response.data.shipping_method);
    } catch (error) {
      console.error("Failed to fetch shipping details:", error);
    }
  };

  const getProductDetails = async () => {
    try {
      const variantIds = data.line_items.map((item) => item.variant_id);
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/cid/getcid`,
        { variantIds } // Sending variant IDs in the request body
      );
      console.log(response.data.data, "setProductCidData"); // Returning the response data
      setProductCidData(response.data.data);
    } catch (error) {
      console.error("Error fetching product details:", error);
      throw error; // Re-throwing the error for further handling
    }
  };

  useEffect(() => {
    getProductDetails();
  }, [data]);

  const renderCids = (responseData) => {
    return responseData
      .map((item) =>
        item.cid
          .map((cid) => `<li> ${cid.id} | ${cid.name} = ${cid.quantity} </li>`)
          .join("")
      )
      .join("");
  };

  return (
    <>
      {priceloader || urgentLoader ? (
        <Box display={index === 0 ? "block" : "none"}>
          <Spinner />
        </Box>
      ) : (
        <Box
          width="90%"
          margin="auto"
          className="print-content"
          fontSize="12px"
        >
          {/* ************************************   FOR EMPTY SPACES ************************************** */}
          <Flex
            height="32vh"
            width="100%"
            justifyContent="center"
            alignItems="center"
            position="relative"
          >
            <Box
              width="50%"
              height="auto"
              marginLeft="auto"
              mr="0"
              textAlign="center"
            >
              {/* {data?.message_receiver && (
                <Flex
                  mb="10px"
                  pl="100px"
                  gap="10px"
                  fontSize="16px"
                  fontWeight="semibold"
                >
                  <Flex>To : </Flex>
                  <Flex fontWeight="semibold">{data?.message_receiver}</Flex>
                </Flex>
              )} */}
              {greetings_message && greetings_message !== "null" && (
                <Flex
                  mb="20px"
                  ml={isArabic(greetings_message) ? "10px" : "35px"}
                  width="95%"
                  // float="right"
                  textAlign={isArabic(greetings_message) ? "right" : "left"}
                  flexWrap="wrap"
                  fontWeight="semibold"
                  fontSize={isArabic(greetings_message) ? "18px" : "16px"}
                  flexDirection="column"
                  fontFamily={
                    isArabic(greetings_message) ? "Arslan" : "Inter-Italic"
                  }
                >
                  {greetings_message.split("\n").map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </Flex>
              )}
              {/* {data?.message_sender && (
                <Flex
                  mt="10px"
                  fontSize="16px"
                  pl="100px"
                  gap="10px"
                  fontWeight="semibold"
                >
                  <Flex>From : </Flex>
                  <Flex> {data?.message_sender}</Flex>
                </Flex>
              )} */}
            </Box>
          </Flex>
          <Divider
            variant="dashed"
            colorScheme="black"
            borderColor="black"
            borderWidth="1.5px"
          />
          <Box>
            {/* ************************************   COD AND LOGO ************************************** */}
            <Flex justifyContent="space-between" p="0px 50px 0px 50px">
              <Flex fap="10px">
                <Box mr="10px">
                  <Image
                    src={fnp_logo}
                    alt="fnp"
                    height="70px"
                    width="150px"
                    margin="10px auto"
                  />
                </Box>
                {isUrgentStamp && (
                  <Image
                    src={urgentLogo}
                    height="45px"
                    width="45px"
                    margin="auto"
                    ml={"5px"}
                  />
                )}         
                {isThirtyMinDelivery && (
                  <Image
                    src={thirtyMinPicture}
                    height="45px"
                    width="70px"
                    margin="auto"
                    ml={"3px"}
                  />
                )}
                {isOneHourDelivery && (
                  <Image
                    src={oneHourDeliveryPicture}
                    height="60px"
                    width="60px"
                    margin="auto"
                  />
                )}
                {isMidnightDelivery && (
                  <Image
                    src={midnightStamp}
                    height="45px"
                    width="70px"
                    margin="auto"
                    ml={"3px"}
                  />
                )}
                {codpicture && (
                  <Image src={COD} height="60px" width="60px" margin="auto" />
                )}
              </Flex>
              <Box>
                <Barcode value={data.suborder_name} width={2} height={60} />
              </Box>
            </Flex>
            <Divider
              colorScheme="black"
              borderColor="black"
              borderWidth="1px"
            />
            {/* *************************   FOR ORDER DETAIL *************************** */}
            <Flex p="10px 50px 10px 50px" justifyContent="space-between">
              <Box textAlign="left" width="60%" flexWrap="wrap">
                <Text fontWeight="bold">Deliver To :</Text>
                {typeof address === "object" ? (
                  <Flex flexDirection="column" flexWrap="wrap">
                    {address?.map((item, i) => (
                      <Text key={i} overflow="visible" maxW="100%">
                        {item}
                      </Text>
                    ))}
                  </Flex>
                ) : (
                  <Text>{address}</Text>
                )}
              </Box>
              <Box textAlign="left">
                <Flex gap="5px">
                  <Text fontWeight="bold">Order :</Text>
                  <Text fontSize="14px"> {data?.name}</Text>
                </Flex>
                {codpicture && (
                  <Flex gap="5px">
                    <Text fontWeight="bold" color="red">
                      Order Amount :
                    </Text>
                    <Text color="red">{calculatePrice()} </Text>
                  </Flex>
                )}
                <Flex gap="5px">
                  <Text fontWeight="bold">Order Date :</Text>
                  <Text>{orderdate}</Text>
                </Flex>
                <Flex gap="5px">
                  <Text fontWeight="bold">Delivery Date :</Text>
                  <Text>{deliverydate}</Text>
                </Flex>
                <Flex gap="5px">
                  <Text fontWeight="bold">Shipping </Text>
                  <Text>:</Text>
                  <Text>{shipping} </Text>
                </Flex>
                <Flex gap="5px">
                  <Text fontWeight="bold">Time : </Text>
                  <Text>{timeSlot}</Text>
                </Flex>
                <Flex gap="5px">
                  <Text fontWeight="bold">Payment Status : </Text>
                  <Text>{isPaid}</Text>
                </Flex>
                <Flex gap="5px">
                  <Text fontWeight="bold">Payment Method : </Text>
                  <Text>{paymentGatewayNames.length > 0
                      ? paymentGatewayNames.join(", ")
                      : "N/A"}</Text>
                </Flex>
              </Box>
              {/* ***** PAYMENT INFORMATION ***** */}
            </Flex>
            {/* *************************   FOR PRODUCT DETAIL *************************** */}
            <Box className="table">
              <Table variant="simple" mt="20px" className="table">
                <Thead
                  className="thead"
                  style={{
                    border: "2px solid black",
                    borderRadius: "5px",
                    padding: "10px",
                    textAlign: "center",
                    paddingTop: "10px",
                  }}
                >
                  <Tr
                    style={{
                      border: "2px solid black",
                      borderRadius: "5px",
                      padding: "10px",
                      textAlign: "center",
                      marginTop: "10px",
                    }}
                  >
                    <Th
                      style={{
                        border: "2px solid black",
                        borderRadius: "5px",
                        padding: "5px",
                        textAlign: "center",
                      }}
                    >
                      quantity
                    </Th>
                    <Th
                      style={{
                        border: "2px solid black",
                        borderRadius: "5px",
                        padding: "5px",
                        textAlign: "center",
                      }}
                    >
                      Product Image
                    </Th>
                    <Th
                      style={{
                        border: "2px solid black",
                        borderRadius: "5px",
                        padding: "5px",
                        textAlign: "center",
                      }}
                    >
                      Title
                    </Th>
                    <Th
                      style={{
                        border: "2px solid black",
                        borderRadius: "5px",
                        padding: "5px",
                        textAlign: "center",
                      }}
                    >
                      Message
                    </Th>

                    <Th
                      style={{
                        border: "2px solid black",
                        borderRadius: "5px",
                        padding: "5px",
                        textAlign: "center",
                      }}
                    >
                      description
                    </Th>
                    <Th
                      style={{
                        border: "2px solid black",
                        borderRadius: "5px",
                        padding: "5px",
                        textAlign: "center",
                      }}
                    >
                      Uploaded Image
                    </Th>
                  </Tr>
                </Thead>
                {dataForTable.map((item, i) => (
                  <Tbody
                    key={i}
                    alignItems="center"
                    style={{
                      border: "2px solid black",
                      borderRadius: "5px",
                      padding: "10px",
                      textAlign: "center",
                    }}
                  >
                    <Tr>
                      <Td
                        width="5px"
                        whiteSpace="normal"
                        wordBreak="break-word"
                        style={{
                          border: "2px solid black",
                          borderRadius: "5px",
                          padding: "5px",
                          textAlign: "center",
                          color: "red",
                          fontWeight: "semibold",
                          fontSize: "18px",
                        }}
                      >
                        {item?.quantity}
                      </Td>
                      <Td
                        width="10px"
                        whiteSpace="normal"
                        wordBreak="break-word"
                        style={{
                          border: "2px solid black",
                          borderRadius: "5px",
                          padding: "10px",
                          textAlign: "center",
                          margin: "auto",
                          width: "100px", // Set the fixed width for the table cell
                        }}
                      >
                        <Image
                          src={item?.image}
                          height="80px"
                          width="auto"
                          maxWidth="100%"
                          margin="auto"
                        />
                      </Td>
                      <Td
                        width="150px"
                        whiteSpace="normal"
                        wordBreak="break-word"
                        style={{
                          border: "2px solid black",
                          borderRadius: "5px",
                          padding: "10px 0px 10px 30px",
                        }}
                      >
                        {item?.name}
                      </Td>
                      <Td
                        width="70px"
                        whiteSpace="normal"
                        wordBreak="break-word"
                        style={{
                          border: "2px solid black",
                          borderRadius: "5px",
                          padding: "10px 0px 10px 30px",
                        }}
                      >
                        {item.message?.replace(/"/g, "")}
                      </Td>

                      <Td
                        width="300px"
                        pl="20px"
                        whiteSpace="normal"
                        wordBreak="break-word"
                        style={{
                          border: "2px solid black",
                          borderRadius: "5px",
                          padding: "10px",
                          textAlign: "center",
                        }}
                      >
                        {/* {productCidData &&
                        productCidData.length > 0 &&
                        productCidData.some(
                          (product) => product.variant_id == item.variant_id
                        ) ? (
                          <Box
                            textAlign="left"
                            flex={5}
                            dangerouslySetInnerHTML={{
                              __html: renderCids(productCidData),
                            }}
                          ></Box>
                        ) : (
                          <Box
                            textAlign="left"
                            pl="20px"
                            flex={5}
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          ></Box>
                        )} */}
                        <Box
                            textAlign="left"
                            pl="20px"
                            flex={5}
                            dangerouslySetInnerHTML={{
                              __html: item.description,
                            }}
                          ></Box>
                      </Td>
                      <Td
                        width="70px"
                        whiteSpace="normal"
                        wordBreak="break-word"
                        style={{
                          border: "2px solid black",
                          borderRadius: "5px",
                          padding: "10px",
                          textAlign: "center",
                        }}
                      >
                        {item.image_prod &&
                          (() => {
                            try {
                              const parsed = JSON.parse(item.image_prod);
                              const url = Array.isArray(parsed)
                                ? parsed[0]
                                : parsed;
                              return (
                                <Image
                                  src={url}
                                  height="80px"
                                  width="80px"
                                  margin="auto"
                                />
                              );
                            } catch (e) {
                              return (
                                <Image
                                  src={item.image_prod}
                                  height="80px"
                                  width="80px"
                                  margin="auto"
                                />
                              );
                            }
                          })()}
                      </Td>
                    </Tr>
                  </Tbody>
                ))}
              </Table>
            </Box>

            <Text
              fontWeight="semibold"
              fontSize="12px"
              mt="10px"
              textAlign="left"
            >
              Sender : {sendername}
            </Text>

            {data?.notes.trim() && (
              <Text
                fontWeight="semibold"
                fontSize="16px"
                mt="10px"
                textAlign="left"
                color="red"
              >
                Notes: {data?.notes}
              </Text>
            )}
          </Box>
        </Box>
      )}
    </>
  );
};

export default SubOrderChallan;
