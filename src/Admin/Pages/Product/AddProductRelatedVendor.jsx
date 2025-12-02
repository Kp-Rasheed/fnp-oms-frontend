import { CloseIcon } from "@chakra-ui/icons";
import { Box, Button, Divider, Flex, Text, useToast } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateVendorInProduct } from "../../redux/AppReducer/Products/action";
import ProductRelatedVendor from "./AddVendorInVariantModal";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

const AddProductRelatedVendor = () => {
  const { id } = useParams();
  const navigate=useNavigate()
  const toast = useToast();
  const dispatch = useDispatch();
  const [addedVendors, setAddedVendors] = useState([]);
  const relatedvendors = useSelector(
    (state) => state.ProductReducer.singleProd
  );

  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing(true);
  }
  function handleSaveClick(id) {
    let data = {
      product_id: id,
      vendor_details: addedVendors,
    };
    dispatch(
      updateVendorInProduct(
        `${process.env.REACT_APP_API_URL}/product/vendor_update`,
        data,
        toast,navigate
      )
    );
    setIsEditing(false);
  }

  function handleDelete(id) {
    let newchar = [...addedVendors];
    newchar = newchar.filter((item) => item !== id);
    setAddedVendors(newchar);
  }

  useEffect(() => {
    if (relatedvendors.length > 0)
      setAddedVendors([...relatedvendors[0].fnp_vendors] || []);
  }, [relatedvendors]);
  return (
    <Box textAlign="left" width={{ base: "80%", md: "60%", lg: "40%" }}>
      <br />
      <Divider />
      {isEditing ? (
        <Box>
          <Box>
            <Flex gap="10px" flexDirection="column">
              {addedVendors.map((item, i) => (
                <Box key={i}>
                  <Flex gap="10px">
                    <Flex
                      p="4"
                      bg="gray.300"
                      mb="10px"
                      flex="2"
                      borderRadius="5px"
                      _hover={{
                        transition: "0.2s",
                        transform: "scale(1.03)",
                        boxShadow: "0 0 5px black",
                      }}
                    >
                      <Text>{item.partner_id}</Text>
                    </Flex>
                    <Button
                      onClick={() => handleDelete(item)}
                      colorScheme="red"
                      padding="10px"
                      margin="auto"
                    >
                      <CloseIcon />
                    </Button>
                  </Flex>
                </Box>
              ))}
            </Flex>
          </Box>
        </Box>
      ) : (
        <Box>
          <Flex gap="10px" flexDirection="column">
            {addedVendors.map((item, index) => (
              <Box p="4" bg="gray.200" mb="10px" borderRadius="5px" key={index}>
                <Text>{item.partner_id}</Text>
              </Box>
            ))}
          </Flex>
        </Box>
      )}
      <br />
      {isEditing ? (
        <Flex gap="10px">
          <Button onClick={() => handleSaveClick(id)} colorScheme="green">
            Save
          </Button>
          <ProductRelatedVendor
            name={"Add Vendor"}
            color="blue"
            heading={"Search Vendor"}
            addedVendors={addedVendors}
            setAddedVendors={setAddedVendors}
            setIsEditing={setIsEditing}
          />
        </Flex>
      ) : addedVendors.length === 0 ? (
        <ProductRelatedVendor
          name={"Add Vendor"}
          color="blue"
          heading={"Search Vendor"}
          addedVendors={addedVendors}
          setAddedVendors={setAddedVendors}
          setIsEditing={setIsEditing}
        />
      ) : (
        <Flex gap="10px">
          <Button
            onClick={handleEditClick}
            colorScheme="blue"
            display={addedVendors.length > 0 ? "block" : "none"}
          >
            Edit
          </Button>
          {/* <ProductRelatedVendor
            name={"Add Vendor"}
            color="blue"
            heading={"Search Vendor"}
            addedVendors={addedVendors}
            setAddedVendors={setAddedVendors}
            setIsEditing={setIsEditing}
          /> */}
        </Flex>
      )}
    </Box>
  );
};

export default AddProductRelatedVendor;
