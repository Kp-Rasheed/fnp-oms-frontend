import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Flex,
  Grid,
  Image,
  Input,
  Text,
  Wrap,
  WrapItem,
  Spinner,
} from "@chakra-ui/react";

import address_icon from "../../../images/icons/address.png";
import delivery_type from "../../../images/icons/delivery-type.png";
import phone_icon from "../../../images/icons/phone-icon.png";
import colander_icon from "../../../images/icons/colander.png";
import watch_icon from "../../../images/icons/watch.png";
import customer_type from "../../../images/icons/customer-type.jpg";

const OrderCards = ({
  item,
  i,
  remark,
  showinput,
  remark_notes,
  setremark_notes,
}) => {
  const [isFastDelivery, setIsFastDelivery] = useState(false);
  const [outLoadedCount, setOutLoadedCount] = useState(0);
  const [deliveryLoadedCount, setDeliveryLoadedCount] = useState(0);

  useEffect(() => {
    let mounted = true;
    const sid = item?.shipping_id;

    let token = null;
    try {
      const tokenRaw = sessionStorage.getItem("partnertoken");
      token = tokenRaw ? JSON.parse(tokenRaw) : null;
    } catch (e) {
      console.warn("Invalid partner token", e);
    }

    if (!sid || !token) return () => (mounted = false);

    const headers = { Authorization: `Bearer ${token}` };

    axios
      .get(`${process.env.REACT_APP_API_URL}/shipping/partner/read/${sid}`, { headers })
      .then((r) => {
        if (!mounted) return;
        const instant = r?.data?.shipping_method?.instant_delivery === true;
        setIsFastDelivery(instant);
      })
      .catch((err) => {
        if (mounted) setIsFastDelivery(false);
      });

    return () => (mounted = false);
  }, []);

  function extractObjdata(obj) {
    let valuesArray = [];

    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        valuesArray.push(obj[key]);
      }
    }
    return valuesArray;
  }

  function extractSenderName(str) {
    if (typeof str === "object") {
      return [str.firstName];
    }
    let parts;
    if (str?.includes("deliver to:")) {
      parts = str?.match(/\d/);
      if (parts) {
        let indexofnum = parts.index;
        let first = str?.substring(0, indexofnum - 1);
        let second = str?.substring(indexofnum);
        return [first.split(":")[1], second];
      }
    } else if (str?.includes("call")) {
      let arr = str?.split(" ");
      let k = [arr[2], arr[3]].join(" ");
      return [true, str, k];
    } else {
      let arr = str?.split(",");
      let first = arr.shift();
      let second = arr.slice();
      return [first, second.join(", ")];
    }
  }
  function findImagetoshow(obj) {
    let k = obj.properties.find((k) => k.name.trim() === "_imagesUrl");
    if (k) {
      return true;
    } else {
      return false;
    }
  }

  function messagetoshow(arr) {
    for (const item of arr) {
      const messageProperty = item.properties.find(
        (property) => property.name.trim() === "_message"
      );
      if (messageProperty) {
        return messageProperty.value;
      }
    }

    return null; // Return null if no image property was found
  }

  function imagetoshow(arr) {
    for (const item of arr) {
      const imageProperty = item.properties.find(
        (property) => property.name.trim() === "_imagesUrl"
      );

      if (imageProperty) {
        return imageProperty.value;
      }
    }

    return null; // Return null if no image property was found
  }
  function ForFindingProductDescription(arr) {
    const prodDescription = arr.find(
      (property) => property.name.trim() === "_product_description"
    );

    if (prodDescription) {
      return prodDescription.value;
    }

    return null; // Return null if no image property was found
  }

  const openImageInNewTab = (imageUrl) => {
    // Replace 'imageUrl' with the actual URL of the image you want to open
    let k = imageUrl;
    window.open(k, "_blank");
    // console.log(imageUrl.replace(/\[|\]/g, "").split(","),"url")
  };

  const checkmultipleimagornot = (imageUrl) => {
    let arr = imageUrl.replace(/\[|\]/g, "").split(",");
    return arr;
  };

  function HandleRemarks(e) {
    let arr = [...remark_notes];
    arr.find((k) => k.id === item.suborder_id).remark =
      e.target.value;
    setremark_notes(arr);
  }

  return (
    <Box p={6} bg="white" position="relative">
      {isFastDelivery && (
        <Box
          position="absolute"
          top="8px"
          right="8px"
          bg="#E53E3E"
          color="white"
          px="12px"
          py="5px"
          borderRadius="6px"
          fontSize="16px"
          fontWeight="600"
          zIndex={10}
        >
          Fast Delivery
        </Box>
      )}
      <Flex justifyContent="space-between">
        <Box w="40px">
          <img
            src={address_icon}
            alt="fnp"
            width="40px"
            height="40px"
            paddingRight="8px"
          />
        </Box>
        <Box w="100%" marginLeft="8px">
          {typeof item.shipping_address === "object" ? (
            <Flex gap="20px">
              <Text
                textAlign="left"
                fontWeight="bold"
                fontSize="14px"
                fontFamily="NexaText-Trial-Heavy"
                color="#2b2b2b"
              >
                {item?.shipping_address?.name}
              </Text>
            </Flex>
          ) : (
            <Text
              textAlign="left"
              fontWeight="400"
              fontSize="14px"
              fontFamily="NexaText-Trial-Heavy"
              color="#2b2b2b"
            >
              {extractSenderName(item.shipping_address) &&
              extractSenderName(item.shipping_address)[0] === true
                ? extractSenderName(item.shipping_address)[2]
                : extractSenderName(item.shipping_address)[0]}
            </Text>
          )}
          {item.allocated_driver_name && (
            <Text
              textAlign="left"
              fontWeight="400"
              fontSize="14px"
              fontFamily="NexaText-Trial-Heavy"
              color="#2b2b2b"
            >
              Allocated To : {item.allocated_driver_name}
            </Text>
          )}
          {/* {item.shipping_address.address1 && (
                    <Text width="70%">{item.shipping_address.address1}</Text>
                  )} */}
          <Flex
            flexWrap="wrap"
            gap="5px"
            textAlign="left"
            fontFamily="NexaText-Trial-Regular"
            color="#2b2b2b"
            fontSize="14px"
            flexDirection="column"
          >
            {typeof item.shipping_address === "object" ? (
              <>
                <Flex gap="5px" flexDirection={{ base: "column", md: "row" }} flexWrap="wrap">
                  {item.shipping_address.address1 && (
                    <Text wordBreak={{ base: "break-word", md: "normal" }} whiteSpace={{ base: "normal", md: "nowrap" }}>
                      {item.shipping_address.address1},</Text>
                  )}
                  {item.shipping_address.address2 && (
                    <Text wordBreak={{ base: "break-word", md: "normal" }} whiteSpace={{ base: "normal", md: "nowrap" }}>
                      {item.shipping_address.address2},</Text>
                  )}
                  {item.shipping_address.city && (
                    <Text>{item.shipping_address.city},</Text>
                  )}
                  {item.shipping_address.country && (
                    <Text>{item.shipping_address.country}</Text>
                  )}
                </Flex>
              </>
            ) : (
              <Text>
                {extractSenderName(item.shipping_address) &&
                  extractSenderName(item.shipping_address)[1]}
                ,
              </Text>
            )}
            <Wrap spacing={{ base: "10px", lg: "60px" }} mb="20px" mt="10px">
              <WrapItem>
                <Flex verticalAlign="middle">
                  <img
                    src={phone_icon}
                    alt="Phone No"
                    width="24px"
                    height="24px"
                  />
                  <Text marginLeft="8px" pt="3px">
                    {item.shipping_address.phone && (
                      <span>{item.shipping_address.phone}</span>
                    )}
                  </Text>
                </Flex>
              </WrapItem>
              <WrapItem>
                <Flex verticalAlign="middle">
                  <img
                    src={delivery_type}
                    alt="Delivery Type"
                    width="40px"
                    height="24px"
                  />
                  <Text marginLeft="8px" pt="3px" display="inline-block">
                    {item.shipping_method}
                  </Text>
                </Flex>
              </WrapItem>
              <WrapItem>
                <Flex verticalAlign="middle" mb="3px">
                  <img
                    src={colander_icon}
                    alt="Delivery Date"
                    width="24px"
                    height="24px"
                  />
                  <Text marginLeft="8px" pt="3px">
                    {new Date(item?.to_be_shipped_on)?.toLocaleDateString(
                      "en-GB"
                    )}
                  </Text>
                </Flex>
              </WrapItem>
              <WrapItem>
                <Flex>
                  <img
                    src={watch_icon}
                    alt="Delivery Slot"
                    width="24px"
                    height="24px"
                  />
                  <Text marginLeft="8px" pt="3px">
                    {item?.time_slot}
                  </Text>
                </Flex>
              </WrapItem>
              <WrapItem>
                <Flex>
                  <img
                    src={customer_type}
                    alt="Delivery Slot"
                    width="24px"
                    height="24px"
                    style={{ opacity: 0.4, filter: "grayscale(40%)" }}
                  />
                  <Text marginLeft="8px" pt="3px">
                    {item?.customer_locale === "en-QA"
                      ? "English Customer"
                      : "Arabic Customer"}
                  </Text>
                </Flex>
              </WrapItem>
            </Wrap>
          </Flex>
        </Box>
      </Flex>
      <Box textAlign="left" alignItems="center">
        {/* {item?.keepSecret === "false" && ( */}
        <Text borderTop="1px #ccc solid" paddingTop="10px">
          Sender : {item?.customer?.first_name} {item?.customer?.last_name}
        </Text>
        {/* )} */}
        {messagetoshow(item.line_items) !== '""' ? (
          <Flex borderTop="1px #ccc solid" marginY="10px" paddingTop="10px">
            <Text>Message On Cake :</Text>
            <Text> {messagetoshow(item.line_items)?.replace(/"/g, "")}</Text>
          </Flex>
        ) : null}
        {imagetoshow(item.line_items) && (
          <>
            {imagetoshow(item.line_items) !== "[]" ? (
              <Flex
                alignItems="center"
                gap="10px"
                borderTop="1px #ccc solid"
                marginY="10px"
                paddingTop="10px"
              >
                <Text> Download Image : </Text>
                {checkmultipleimagornot(imagetoshow(item.line_items)).map(
                  (img) => (
                    <Image
                      style={{ cursor: "pointer" }}
                      onClick={() => openImageInNewTab(img.replace(/"/g, ""))}
                      src={img.replace(/"/g, "")}
                      height="50px"
                      width="50px"
                    />
                  )
                )}
              </Flex>
            ) : null}
          </>
        )}
        {item.remark_notes && (
          <Text
            color="red"
            borderTop="1px #ccc solid"
            marginY="10px"
            paddingTop="10px"
          >
            Remarks : {item.remark_notes}
          </Text>
        )}
      </Box>
      <Flex
        direction={{ base: "column", md: "row" }}
        gap="20px"
        mt="20px"
        flexWrap="wrap"
      >
        <Box
          flex={{
            base: "unset",
            md:
              item?.delivery_proof_images?.length > 0 ||
              item?.outForDeliveryImage?.length > 0
                ? 2
                : 1,
          }}
          marginTop="15px"
          fontFamily="NexaText-Trial-Regular"
          borderTop="1px #ccc solid"
          paddingTop="15px"
        >
          {item?.line_items?.map((prod, i) => (
            <Flex
              key={i}
              margin="auto"
              color="gray.500"
              mb="20px"
              justifyContent="space-between"
              flexDirection={{ base: "column", md: "row" }}
            >
              <Flex gap="30px" flexDirection={{ base: "column", md: "row" }}>
                <Image
                  src={
                    prod.properties.filter(
                      (k) => k.name.trim() === "_product_image"
                    )[0]?.value
                  }
                  width="200px"
                  height="200px"
                />
                <Box>
                  <Flex flexDir="column" textAlign="left" marginBottom="20px">
                    <Text color="#2b2b2b" fontSize="14px" fontWeight="700">
                      {prod.title}
                    </Text>
                    <Text color="#2b2b2b" fontSize="14px">
                      SKU: {prod.sku}
                    </Text>
                    <Text textAlign="left" color="#e53e3e" fontSize="14px">
                      QTY: {prod.quantity}
                    </Text>
                  </Flex>
                  <Box
                    textAlign="left"
                    color="#2b2b2b"
                    marginLeft="15px"
                    fontSize="14px"
                    flex={5}
                    dangerouslySetInnerHTML={{
                      __html: ForFindingProductDescription(prod.properties),
                    }}
                  ></Box>
                </Box>
              </Flex>
            </Flex>
          ))}
          <Flex flexWrap="wrap">
            {item.notes && (
              <Text
                fontWeight="extrabold"
                marginY="10px"
                paddingTop="10px"
                textAlign="left"
                color="red"
                fontSize="18px"
                width="100%"
              >
                Special Instructions : {item.notes}
              </Text>
            )}
            {remark && showinput && (
              <Input
                placeholder="Write Remarks"
                width="40%"
                onChange={HandleRemarks}
              />
            )}
          </Flex>
        </Box>

        {/* Out For Delivery Images */}
        { item?.outForDeliveryImage?.length > 0 && (
          <Box flex="1" borderTop="1px solid #ccc" paddingTop="20px" mt="20px">
            <Text fontWeight="700" fontSize="16px" color="#2b2b2b" mb="15px">
              Out For Delivery Images
            </Text>
            <Grid
              templateColumns="repeat(auto-fill, minmax(150px, 1fr))"
              gap={4}
            >
              {item?.outForDeliveryImage.map((url, index) => (
                <Box key={index} position="relative">
                  <Flex
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    alignItems="center"
                    justifyContent="center"
                    bg="rgba(255,255,255,0.6)"
                    borderRadius="8px"
                    display={outLoadedCount >= index + 1 ? "none" : "flex"}
                    zIndex={2}
                  >
                    <Spinner />
                  </Flex>
                  <Image
                    src={url}
                    alt={`Out for delivery image ${index + 1}`}
                    width="100%"
                    height="150px"
                    objectFit="contain"
                    borderRadius="8px"
                    cursor="pointer"
                    onClick={() => window.open(url, "_blank")}
                    onLoad={() => setOutLoadedCount((c) => Math.max(c, index + 1))}
                    onError={() => setOutLoadedCount((c) => Math.max(c, index + 1))}
                  />
                </Box>
              ))}
            </Grid>
          </Box>
        )}

        {/* Delivery Proof Images */}
        {item?.status === "fulfilled" &&
          item?.delivery_proof_images?.length > 0 && (
            <Box
              flex="1"
              borderTop="1px solid #ccc"
              paddingTop="20px"
              mt="20px"
            >
              <Text fontWeight="700" fontSize="16px" color="#2b2b2b" mb="15px">
                Delivery Proof Images
              </Text>
              <Grid
                templateColumns="repeat(auto-fill, minmax(150px, 1fr))"
                gap={4}
              >
                {item?.delivery_proof_images.map((url, index) => (
                  <Box key={index} position="relative">
                    <Flex
                      position="absolute"
                      top={0}
                      left={0}
                      right={0}
                      bottom={0}
                      alignItems="center"
                      justifyContent="center"
                      bg="rgba(255,255,255,0.6)"
                      borderRadius="8px"
                      display={deliveryLoadedCount >= index + 1 ? "none" : "flex"}
                      zIndex={2}
                    >
                      <Spinner />
                    </Flex>
                    <Image
                      src={url}
                      alt={`Delivery proof ${index + 1}`}
                      width="100%"
                      height="150px"
                      objectFit="contain"
                      borderRadius="8px"
                      cursor="pointer"
                      onClick={() => window.open(url, "_blank")}
                      onLoad={() => setDeliveryLoadedCount((c) => Math.max(c, index + 1))}
                      onError={() => setDeliveryLoadedCount((c) => Math.max(c, index + 1))}
                    />
                  </Box>
                ))}
              </Grid>
            </Box>
          )}
      </Flex>
    </Box>
  );
};

export default OrderCards;
