import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Box,
  Flex,
} from "@chakra-ui/react";
import { AiFillHome } from "react-icons/ai";
import { IoIosPeople } from "react-icons/io";

// import { FaBoxesPacking } from "react-icons/fa";

const CCAccordianCatalog = () => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState(null);

  const handleAccordionClick = (index) => {
    setActiveItem(index);
  };

  return (
    <div>
      <Accordion width="210px" allowToggle>
        <AccordionItem>
          <h2>
            <AccordionButton
              onClick={() => {
                navigate("/customer-care");
                handleAccordionClick(0);
              }}
              bg={activeItem === 0 ? "gray.200" : ""}
              color={activeItem === 0 ? "#7D8035" : ""}
            >
              <Box as="span" flex="1" textAlign="left">
                <Flex
                  gap="10px"
                  alignItems="center"
                  fontSize="14px"
                  fontWeight="bold"
                >
                  <AiFillHome fontSize="20px" />
                  Home
                </Flex>
              </Box>
            </AccordionButton>
          </h2>
        </AccordionItem>

        <AccordionItem>
          <h2>
            <AccordionButton
              onClick={() => {
                navigate("customer-care/dashboard");
                handleAccordionClick(1);
              }}
              bg={activeItem === 1 ? "gray.200" : ""}
              color={activeItem === 1 ? "#7D8035" : ""}
            >
              <Box as="span" flex="1" textAlign="left">
                <Flex
                  gap="10px"
                  alignItems="center"
                  fontSize="14px"
                  fontWeight="bold"
                >
                  <AiFillHome fontSize="20px" />
                  Dashboard
                </Flex>
              </Box>
            </AccordionButton>
          </h2>
        </AccordionItem>

        <AccordionItem>
          <h2>
            <AccordionButton
              onClick={() => {
                handleAccordionClick(2);
              }}
              bg={activeItem === 2 ? "gray.200" : ""}
              color={activeItem === 2 ? "#7D8035" : ""}
            >
              <Box as="span" flex="1" textAlign="left">
                <Flex
                  gap="10px"
                  alignItems="center"
                  fontSize="14px"
                  fontWeight="bold"
                >
                  <IoIosPeople fontSize="20px" />
                  Leads
                </Flex>
              </Box>
              <AccordionIcon />
            </AccordionButton>
          </h2>
          <AccordionPanel pb={4}>
            <AccordionItem>
              <h2>
                <Flex
                  textAlign="left"
                  paddingLeft="18px"
                  height="40px"
                  alignItems="center"
                  _hover={{ cursor: "pointer" }}
                  onClick={() => {
                    navigate(
                      "/customer-care/abandoned-orders?status=ABC&lead_status=all"
                    );
                    handleAccordionClick(2.1);
                  }}
                  bg={activeItem === 2.1 ? "gray.200" : ""}
                  color={activeItem === 2.1 ? "#7D8035" : ""}
                >
                  <Box
                    as="span"
                    flex="1"
                    textAlign="left"
                    fontWeight="bold"
                    fontSize="14px"
                  >
                    ABC
                  </Box>
                </Flex>
              </h2>
            </AccordionItem>

            <AccordionItem>
              <h2>
                <Flex
                  textAlign="left"
                  paddingLeft="18px"
                  height="40px"
                  alignItems="center"
                  _hover={{ cursor: "pointer" }}
                  onClick={() => {
                    navigate(
                      "/customer-care/abandoned-orders?status=PNI&lead_status=all"
                    );
                    handleAccordionClick(2.2);
                  }}
                  bg={activeItem === 2.2 ? "gray.200" : ""}
                  color={activeItem === 2.2 ? "#7D8035" : ""}
                >
                  <Box
                    as="span"
                    flex="1"
                    textAlign="left"
                    onClick={() =>
                      navigate(
                        "/customer-care/abandoned-orders?status=PNI&lead_status=all"
                      )
                    }
                    fontWeight="bold"
                    fontSize="14px"
                  >
                    PNI
                  </Box>
                </Flex>
              </h2>
            </AccordionItem>

            <AccordionItem>
              <h2>
                <Flex
                  textAlign="left"
                  paddingLeft="18px"
                  height="40px"
                  alignItems="center"
                  _hover={{ cursor: "pointer" }}
                  onClick={() => {
                    navigate(
                      "/customer-care/abandoned-orders?status=PNC&lead_status=all"
                    );
                    handleAccordionClick(2.3);
                  }}
                  bg={activeItem === 2.3 ? "gray.200" : ""}
                  color={activeItem === 2.3 ? "#7D8035" : ""}
                >
                  <Box
                    as="span"
                    flex="1"
                    textAlign="left"
                    onClick={() =>
                      navigate(
                        "/customer-care/abandoned-orders?status=PNC&lead_status=all"
                      )
                    }
                    fontWeight="bold"
                    fontSize="14px"
                  >
                    PNC
                  </Box>
                </Flex>
              </h2>
            </AccordionItem>
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default CCAccordianCatalog;
