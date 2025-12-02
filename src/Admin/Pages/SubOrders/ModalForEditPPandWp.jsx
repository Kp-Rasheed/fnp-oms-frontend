import React from "react";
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
} from "@chakra-ui/react";

const ModalForEditPPandWp = ({
  isOpen,
  onClose,
  priceforpp,
  setPricforpp,
  onClickFn,
}) => {
  return (
    <div>
      {" "}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Edit PP or WP</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Input
              placeholder="Edit PP or WP"
              onChange={(e) => setPricforpp(e.target.value)}
            />
          </ModalBody>

          <ModalFooter>
            <Button colorScheme="green" mr={3} onClick={onClickFn}>
              Save
            </Button>
            <Button colorScheme="red" onClick={onClose}>
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default ModalForEditPPandWp;
