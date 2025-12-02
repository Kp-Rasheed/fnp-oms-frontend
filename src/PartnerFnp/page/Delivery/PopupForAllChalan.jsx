import React, { useRef } from 'react'
import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    Button,
    Box,
  } from '@chakra-ui/react'
import VIewAllChallan from './VIewAllChallan'
import { useSelector } from 'react-redux';
import 'jspdf-autotable';
import ReactToPrint from 'react-to-print';
import './print.css';

const PopupForAllChalan = ({ onClose, isOpen }) => {
  const partnerDetail = useSelector((state) => state.VendorReducer.singlevendor[0]?.partner);
  const pdref = useRef();


  return (
    <div>
      <Modal onClose={onClose} size={'full'} isOpen={isOpen}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <ReactToPrint
              trigger={() => <Button colorScheme='green'>Print</Button>}
              content={() => pdref.current}
            />
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box ref={pdref}>
              {partnerDetail?.accepted_orders.map((item, i) => (
                <Box key={i} data-item-id={item._id} className='print-content' mb="100px">
                  <VIewAllChallan id={item._id} />
                </Box>
              ))}
            </Box>
          </ModalBody>
          <ModalFooter>
            <Button onClick={onClose}>Close</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default PopupForAllChalan;