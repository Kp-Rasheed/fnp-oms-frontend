import { Box, Button, SimpleGrid, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const CCHome = () => {
  const navigate = useNavigate();
  const statuses = [
    { title: "Abandoned cart", status: "ABC" },
    { title: "Payment not initiated", status: "PNI" },
    { title: "Payment not confirmed", status: "PNC" },
  ];

  return (
    <h1 style={{ fontSize: "50px", fontWeight: "bolder" }}>CC-Home</h1>
    // <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} p={4}>
    //   {statuses.map((status, index) => (
    //     <Box
    //       key={index}
    //       borderWidth="2px"
    //       borderRadius="lg"
    //       borderColor={"black"}
    //       p={4}
    //       // onClick={() =>
    //       //   navigate(
    //       //     `/customer-care/abandoned-orders?status=${status.status}&lead_status=unrecovered`
    //       //   )
    //       // }
    //       textAlign="center"
    //       cursor={"pointer"}
    //     >
    //       <Text
    //         fontSize="lg"
    //         fontWeight="bold"
    //         mb={3}
    //         onClick={() =>
    //           navigate(
    //             `/customer-care/abandoned-orders?status=${status.status}&lead_status=all`
    //           )
    //         }
    //       >
    //         {status.title}
    //       </Text>
    //       <Button
    //         size="sm"
    //         colorScheme="gray"
    //         mr={2}
    //         onClick={() =>
    //           navigate(
    //             `/customer-care/abandoned-orders?status=${status.status}&lead_status=unrecovered`
    //           )
    //         }
    //       >
    //         Unrecovered
    //       </Button>
    //       <Button
    //         size="sm"
    //         colorScheme="green"
    //         mr={2}
    //         onClick={() =>
    //           navigate(
    //             `/customer-care/abandoned-orders?status=${status.status}&lead_status=recovered`
    //           )
    //         }
    //       >
    //         Recovered
    //       </Button>
    //       <Button
    //         size="sm"
    //         colorScheme="red"
    //         onClick={() =>
    //           navigate(
    //             `/customer-care/abandoned-orders?status=${status.status}&lead_status=disposed`
    //           )
    //         }
    //       >
    //         Disposed
    //       </Button>
    //     </Box>
    //   ))}
    // </SimpleGrid>
  );
};

export default CCHome;
