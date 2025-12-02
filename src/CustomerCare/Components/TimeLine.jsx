import { Avatar, Box, Divider, Flex, Heading, Text } from "@chakra-ui/react";
import React from "react";
import Moment from "react-moment";
import "moment-timezone";

const TimeLine = ({ abandonedOrder }) => {
  function convertGMTtoSaudiTime(gmtTime) {
    const options = {
      timeZone: "Asia/Riyadh",
      hour12: false,
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    };

    const saudiTime = new Date(gmtTime).toLocaleString("en-US", options);
    return saudiTime;
  }
  function reverseArray(arr) {
    return arr.reverse();
  }
  return (
    <Box my={5} p={3} maxH="500px" overflowY="auto">
      <Heading size={"md"} mb={2} color={"black"} textAlign={"left"}>
        Timeline
      </Heading>
      <Divider size={1} my={2} borderBottomColor={"black"} mb="20px" />
      <Box>
        {abandonedOrder?.status_history?.length > 0 &&
          reverseArray(abandonedOrder?.status_history)?.map((item, i) => (
            <Flex key={i} alignItems="center">
              <Flex
                flexDirection="column"
                textAlign="left"
                // width="75%"
                borderLeft="3px solid black"
              >
                <Flex gap="40px" alignItems="center" ml="-8px">
                  <Box>
                    <Box
                      backgroundColor="black"
                      mt="4px"
                      height="15px"
                      width="15px"
                      borderRadius="50%"
                    ></Box>
                  </Box>
                  <Flex ml="-25px" flexDirection="column" pb="8px">
                    <Text color="black">
                      <b>Activity: </b> {item?.activity}
                    </Text>
                    <Text color="black">
                      {" "}
                      {item.reason ? <b>Reason:</b> : ""} {item.reason}
                    </Text>
                    <Text color="black">
                      <b>User: </b> {item.created_by?.name}
                    </Text>
                    <Text color="black">
                      <b>Date: </b>
                      <Moment format="DD-MM-YYYY HH:mm:ss" tz="Asia/Riyadh">
                        {item?.updatedAt}
                      </Moment>
                    </Text>
                  </Flex>
                </Flex>
              </Flex>
            </Flex>
          ))}
      </Box>
    </Box>
  );
};

export default TimeLine;
