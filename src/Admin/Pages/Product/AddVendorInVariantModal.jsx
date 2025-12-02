import React, { useEffect, useState } from "react";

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
  Text,
  Box,
  Flex,
  Checkbox,
  FormLabel,
  Stack,
  Skeleton,
} from "@chakra-ui/react";

import Search from "../../Fucntions/search/Search";
import { useSelector } from "react-redux";

import { useDispatch } from "react-redux";
import {
  UpdateVariantDetailInProductDetail,
  getSearchedData,
} from "../../redux/Admin/AppReducer/Products/action";

const AddVendorInVariantModal = (props) => {
  const { onOpen } = useDisclosure();
  const dispatch = useDispatch();

  const product = useSelector((state) => state.ProductReducer.singleProd);
  const [vendor, setVendor] = useState([]);
  const searched = useSelector((state) => state.ProductReducer.searched);

  let vendorforState = product[0].variants.filter(
    (vendor) => vendor.id === props.varID
  );
  let vendorSubGroupData =
    vendorforState.length > 0
      ? JSON.parse(vendorforState[0]?.vendor_subgroup_data)
      : [];

  const [newaddedVendors, setNewAddedVendors] = useState(
    vendorSubGroupData || []
  );

  function handleaddingVendorCheckbox(e, item, id) {
    if (e.target.checked) {
      let arr = [...newaddedVendors];
      arr.push(item);
      setNewAddedVendors(arr);
    } else {
      let arr = [...newaddedVendors];
      arr = arr.filter((vendor) => vendor.partner_id !== item.partner_id);
      setNewAddedVendors(arr);
    }
  }

  function handleVendorSave(id, vendor) {
    let newproduct = [...product];
    let newven = newproduct[0].variants;
    let newvariants = newven.filter((variant) => variant.id === id)[0];
    newvariants.vendor_subgroup_data = JSON.stringify(vendor);
    dispatch(UpdateVariantDetailInProductDetail(newproduct));
    props.onClose();
  }

  function NoVendorsAdded() {
    props.onClose();
  }

  useEffect(() => {
    setVendor(searched?.partnerList || []);
  }, [searched]);

  useEffect(() => {
    setNewAddedVendors(vendorSubGroupData);
  }, [vendorSubGroupData.length]);

  function handleOnclose() {
    props.onClose();
  }

  return (
    <>
      <Modal
      closeOnOverlayClick={false}
        isOpen={props.isOpen}
        onClose={handleOnclose}
        size="xl"
        blockScrollOnMout={true}
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{props.heading}</ModalHeader>
          <ModalCloseButton onClick={NoVendorsAdded} />
          <ModalBody>
            <Box fontWeight="bold" mb="1rem">
              <Search
                filter={["title", "type", "tags", "id", "sku"]}
                placeholder="Search Related Vendors .."
                dispatchfunction={getSearchedData}
                urltodispatch={`${process.env.REACT_APP_API_URL}/partner/all`}
              />
            </Box>
            {vendor.length < 1 ? (
              <Stack>
                <Skeleton height="20px" />
                <Skeleton height="20px" />
                <Skeleton height="20px" />
                <Skeleton height="20px" />
                <Skeleton height="20px" />
                <Skeleton height="20px" />
              </Stack>
            ) : (
              <Flex overflowY="scroll" maxHeight="400px" flexDirection="column">
                {vendor &&
                  vendor.map((item, i) => (
                    <FormLabel
                      key={i}
                      height="30px"
                      p="6"
                      alignItems="center"
                      gap="20px"
                      display="inline-flex"
                      _hover={{ bg: "gray.100", cursor: "pointer" }}
                    >
                      <Checkbox
                        size="md"
                        mb="5px"
                        isChecked={newaddedVendors.some(
                          (vendor) => vendor.partner_id === item.partner_id
                        )}
                        //  checked={JSON.parse(props.presentVariant.vendor_subgroup_data).map(x=>x.vendor_id).includes(item.partner_id)}
                        onChange={(e) =>
                          handleaddingVendorCheckbox(e, item, props.varID)
                        }
                      />
                      <Text textAlign="center" alignItems="center">
                        {item.partner_name} / {item.partner_id}
                      </Text>
                    </FormLabel>
                  ))}
              </Flex>
            )}
          </ModalBody>

          <ModalFooter>
            <Button mr="20px" onClick={NoVendorsAdded}>
              Cancel
            </Button>
            <Button
              colorScheme="green"
              onClick={() => handleVendorSave(props.varID, newaddedVendors)}
            >
              Add
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default AddVendorInVariantModal;
