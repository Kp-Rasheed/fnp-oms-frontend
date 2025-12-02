import { useEffect, useState } from "react";
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Box,
  Flex,
  Heading,
  Text,
  Td,
  TableContainer,
  Button,
  useToast,
  IconButton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  useDisclosure,
  Badge,
} from "@chakra-ui/react";

import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FiEye } from "react-icons/fi";
import { format } from "date-fns";

const ErrorLogs = () => {
  const toast = useToast();
  const navigate = useNavigate();

  const [logsData, setLogsData] = useState(null);
  const [page, setPage] = useState(1);
  const [userLoading, setUserLoading] = useState(false);

  const [selectedLog, setSelectedLog] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const getLogs = async () => {
    if (userLoading) return;
    setUserLoading(true);

    const headers = {
      Authorization: `Bearer ${JSON.parse(sessionStorage.getItem("admintoken"))}`,
    };

    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/error-logs/all?page=${page}`,
        { headers }
      );

      setLogsData(response.data);
    } catch (err) {
      if (err.response?.data?.err === "Invalid token") {
        sessionStorage.removeItem("admintoken");
        navigate("/admin/login");
        return;
      }

      toast({
        title: "Something went wrong",
        status: "error",
        duration: 3000,
      });
    } finally {
      setUserLoading(false);
    }
  };

  useEffect(() => {
    getLogs();
  }, [page]);

  const openStackView = (log) => {
    setSelectedLog(log);
    onOpen();
  };

  return (
    <Box width="100%">
      <Flex justifyContent="space-between" mb="20px">
        <Heading as="h4" size="lg" fontWeight="medium">
          Error Logs
        </Heading>
      </Flex>

      {userLoading ? (
        <Text fontSize="30px" fontWeight="semibold" mt="50px">
          Loading...
        </Text>
      ) : (
        <Box
          borderRadius="10px"
          bg="white"
          boxShadow="rgba(0,0,0,0.05) 0px 6px 24px, rgba(0,0,0,0.08) 0px 0px 0px 1px"
          p="20px"
        >
          <TableContainer>
            <Table variant="simple" colorScheme="gray">
              <Thead bg="gray.100">
                <Tr>
                  <Th>S.No</Th>
                  <Th>User</Th>
                  <Th>Method</Th>
                  <Th>URL</Th>
                  <Th>Status</Th>
                  <Th>IP</Th>
                  <Th>Date</Th>
                  <Th>Error</Th>
                  <Th>Action</Th>
                </Tr>
              </Thead>

              <Tbody>
                {logsData?.logs?.map((log, index) => (
                  <Tr key={log._id}>
                    <Td>{(page - 1) * 10 + (index + 1)}</Td>

                    <Td>
                      <Text fontWeight="bold">
                        {log.user?.username || "N/A"}
                      </Text>
                    </Td>

                    <Td>
                      <Badge colorScheme="purple">{log.method}</Badge>
                    </Td>

                    <Td maxW="250px">
                      <Text noOfLines={1}>{log.url}</Text>
                    </Td>

                    <Td>
                      <Badge colorScheme="red">{log.status_code}</Badge>
                    </Td>

                    <Td>{log.ip}</Td>

                    <Td>
                      {format(new Date(log.createdAt), "dd MMM yyyy, hh:mm a")}
                    </Td>

                    <Td maxW="200px">
                      <Text noOfLines={1} color="red.500">
                        {log.error_message}
                      </Text>
                    </Td>

                    <Td>
                      <IconButton
                        icon={<FiEye />}
                        colorScheme="blue"
                        size="sm"
                        onClick={() => openStackView(log)}
                      />
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          <Flex justifyContent="center" mt="20px" gap="10px">
            <Button
              onClick={() => setPage(page - 1)}
              isDisabled={page <= 1}
            >
              Previous
            </Button>

            <Button>{page}</Button>

            <Button
              onClick={() => setPage(page + 1)}
              isDisabled={page >= logsData?.pages}
            >
              Next
            </Button>
          </Flex>
        </Box>
      )}

      {/* View Stack Modal */}
      <Modal size="xl" isOpen={isOpen} onClose={onClose} scrollBehavior="inside">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Error Stack Trace</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Box
              bg="gray.900"
              color="white"
              p="15px"
              borderRadius="8px"
              fontSize="14px"
              whiteSpace="pre-wrap"
            >
              {selectedLog?.error_stack}
            </Box>
          </ModalBody>

          <ModalFooter>
            <Button onClick={onClose}>Close</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default ErrorLogs;
