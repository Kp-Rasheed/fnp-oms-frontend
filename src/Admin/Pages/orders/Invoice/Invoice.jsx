import {
    Avatar, Box, Button, Divider, Flex, Heading,
    Text, Card, CardBody, TableContainer, Table, Thead, Tr, Th, Tbody, Td
} from '@chakra-ui/react'
import React, { useRef } from 'react'
import ReactToPrint from 'react-to-print'



function Invoice() {
    const invoiceRef = useRef(null)
  return (
    <>
    <Flex 
    justifyContent="flex-end">
    <ReactToPrint
 
    trigger={() => <Button colorScheme='green'>Print</Button>}
    content={() => invoiceRef.current}
  />
    </Flex>
    <Box ref={invoiceRef} 
    boxShadow="rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px"
    backgroundColor="white"
    borderRadius="7px"
    p="3"
    mt="20px"
    >
        <Box  mt={1}>
            <Box p={5}>
                <Flex>
                    <Flex flexBasis={'80%'}>
                        <Text fontSize={25} fontWeight={'semibold'} mt={"2px"}>Rental Invoice&nbsp;</Text>
                        <Text fontSize={28} fontWeight={'normal'}> - R2223/Feb5159298</Text>
                    </Flex>  
                    <Flex flexBasis={"20%"} alignItems={'center'} justifyContent={'flex-end'}>
                        <Text fontSize={11}>24/03/2023 5:07 PM</Text>
                    </Flex>     
                </Flex>
                <Divider mt={3} mb={3} color={'#E9E8E8'} borderWidth="1.3px"/>
                {/* logo part */}
                <Flex >
                    <Flex alignItems={'center'} flexBasis={'65%'} textAlign="left">
                        <Avatar size='lg' name='logo' src='#' />  
                        <Box ml={2}>
                                <Heading p={1} fontSize={22} fontWeight={'semibold'}>Edunetwork Private Limited</Heading>
                                <Box pl={1} pr={1}>
                            <Flex>nom
                                <Heading fontSize={16} fontWeight={'semibold'} mt={'2px'}>CIN Number&nbsp;</Heading>
                                <Text wordBreak={'break-all'}> : U72200KA2012PTC063551</Text>
                            </Flex>
                            <Flex>
                                <Heading fontSize={16} fontWeight={'semibold'} mt={'2px'}>GSTIN&nbsp;</Heading>
                                <Text wordBreak={'break-all'}> : 29AADCE0327Q1ZC</Text>
                            </Flex>
                            </Box>
                        </Box>  
                    </Flex>
                    <Flex flexBasis={'35%'} flexDirection={'column'} >
                            <Flex wrap={'wrap'}>
                            <Flex>
                                <Heading fontSize={16} fontWeight={'semibold'} mt={'2px'}>State&nbsp;</Heading>
                                <Text wordBreak={'break-all'}> : Karnataka ||&nbsp;</Text>
                            </Flex>
                            <Flex>
                                <Heading fontSize={16} fontWeight={'semibold'} mt={'2px'}>State Code&nbsp;</Heading>
                                <Text wordBreak={'break-all'}> : 29&nbsp;</Text>
                            </Flex>
                            <Flex>
                                <Heading fontSize={16} fontWeight={'semibold'} mt={'2px'}>City&nbsp;</Heading>
                                <Text wordBreak={'break-all'}> : Bangalore</Text>
                            </Flex>
                            </Flex>
                            <Flex >
                                <Heading fontSize={16} fontWeight={'semibold'} mt={'2px'} lineHeight={'22px'}>Address&nbsp;
                                <Text as="span" fontWeight={'normal'}> : Edunetwork Pvt Ltd, Survey no. 79/11,Singasandra Revenue Layout,Begur Hobli South Taluk, Bangalore – 560068
                                </Text>
                                </Heading>
                               
                            </Flex>
                    </Flex>
                </Flex>

{/* Invoice details */}
                <Card bgColor={'blackAlpha.50'} mt={5} style={{ pageBreakInside: 'avoid' }} textAlign="left">
                    <CardBody>
                        <Flex>
                            <Box flexBasis={'60%'}>
                                <Text fontSize={25} fontWeight={'semibold'} mb={2}>Invoice Details</Text>
                                <Flex>
                                    <Heading flexBasis={'45%'} fontSize={17} fontWeight={'semibold'}>Invoice Number&nbsp;</Heading>
                                    <Text flexBasis={'10%'}> : </Text>
                                    <Text flexBasis={'45%'}>R2223/Feb5159298</Text>
                                </Flex>
                                <Flex mt={2}>
                                    <Heading flexBasis={'45%'} fontSize={17} fontWeight={'semibold'}>Invoice Date&nbsp;</Heading>
                                    <Text flexBasis={'10%'}> : </Text>
                                    <Text flexBasis={'45%'}>28 Feb 2023</Text>
                                </Flex>
                                <Flex mt={2}>
                                    <Heading flexBasis={'45%'} fontSize={17} fontWeight={'semibold'}>Total Rent&nbsp;</Heading>
                                    <Text flexBasis={'10%'}> : </Text>
                                    <Text flexBasis={'45%'}>₹1244.07</Text>
                                </Flex>
                                <Flex mt={2}>
                                    <Heading flexBasis={'45%'}fontSize={17} fontWeight={'semibold'}>Total Discount&nbsp;</Heading>
                                    <Text flexBasis={'10%'}> : </Text>
                                    <Text flexBasis={'45%'}>₹75.04</Text>
                                </Flex>
                                <Flex mt={2}>
                                    <Heading flexBasis={'45%'} fontSize={17} fontWeight={'semibold'}>Total Late Fee&nbsp;</Heading>
                                    <Text flexBasis={'10%'}> : </Text>
                                    <Text flexBasis={'45%'}>₹0.00</Text>
                                </Flex>
                                <Flex mt={2}>
                                    <Heading flexBasis={'45%'} fontSize={17} fontWeight={'semibold'}>Total Tax&nbsp;</Heading>
                                    <Text flexBasis={'10%'}> : </Text>
                                    <Text flexBasis={'45%'}>₹210.42</Text>
                                </Flex>
                                <Flex mt={1}>
                                    <Heading flexBasis={'45%'} fontSize={24} fontWeight={'semibold'} mt={'4px'}>Net Payable&nbsp;</Heading>
                                    <Text mt={'6px'} flexBasis={'10%'}> : </Text>
                                    <Text flexBasis={'45%'} fontSize={24} fontWeight={'bold'} color={"gray.600"}>₹1379.45</Text>
                                </Flex>
                            </Box>
                            <Box flexBasis={'40%'} textAlign="left">
                            <Text fontSize={25} fontWeight={'semibold'}  mb={2}>Billed to</Text>
                            <Text  wordBreak={'break-all'}>John Doe</Text>
                            <Text  wordBreak={'break-all'}>1234567890</Text>
                            <Text  as="span"  wordBreak={'break-all'}>2440House 2440, Flat No. 101,
                                    15th Cross, 26th Main, Sector 1,
                                    Hsr Layout - 560102, Bangalore,
                                    560102</Text>                          
                            </Box>
                        </Flex>
                    </CardBody>
                </Card>
                {/* Invoice Items(s) Details */}
                <Box mt={5} >
                <Text fontSize={25} fontWeight={'semibold'} mb={2}>Invoice Item(s) Details</Text>
                    <TableContainer >
                        <Table variant='unstyled' >
                            <Thead  borderBottom={'1px solid #eef1f6'} style={{ pageBreakInside: 'avoid' }}>
                                <Tr>
                                    <Th fontSize={'12px'} px={1} color={"gray.600"}>S.No</Th>
                                    <Th fontSize={'12px'} pl={1} color={"gray.600"}>Particulars</Th>
                                    <Th fontSize={'12px'} px={2} pl={0} color={"gray.600"}>Rate</Th>
                                    <Th fontSize={'12px'} px={2} color={"gray.600"}>Coupoun <br/>Discount</Th>
                                    <Th fontSize={'12px'} px={2} color={"gray.600"}>Extension <br/> Discount</Th>
                                    <Th fontSize={'12px'} px={2} color={"gray.600"}>Late <br/>Fees</Th>
                                    <Th fontSize={'12px'} px={2} color={"gray.600"}>Taxable <br/>Value</Th>
                                    <Th fontSize={'12px'} px={2} color={"gray.600"}>IGST</Th>
                                    <Th fontSize={'12px'} px={2} color={"gray.600"}>CGST</Th>
                                    <Th fontSize={'12px'} px={2} color={"gray.600"}>SGST</Th>
                                    <Th fontSize={'12px'} px={2} pr={0} textAlign={'right'} color={"gray.600"}>Net <br/>Payable</Th>
                                </Tr>
                            </Thead>
                            <Tbody overflow="hidden" whiteSpace="pre-wrap"  textAlign={'left'} borderBottom={'1px solid #eef1f6'}>
                                <Tr>
                                <Td pl={3} pr={0}>
                                    <Text>1</Text>
                                </Td>
                                <Td  px={0} >
                                <Flex textAlign={'left'}>
                                    <Box>
                                        <Flex>
                                            <Text fontSize={14} ><Text fontWeight={'semibold'} as="span" color={"gray.600"}>Item</Text> : Top Load Washing Machine</Text>
                                        </Flex>
                                        <Flex>
                                            <Text fontSize={14}><Text fontWeight={'semibold'} as="span" color={"gray.600"}>Dates Used</Text> : 2023-02-01 - 2023-02-28</Text>
                                        </Flex>
                                        <Flex wordBreak={'break-all'}>
                                            <Text fontSize={14}><Text fontWeight={'semibold'} as="span" color={"gray.600"}>Ref</Text> : 12751118</Text>
                                        </Flex>
                                        <Flex wordBreak={'break-all'}>
                                            <Text fontSize={14}><Text fontWeight={'semibold'} as="span" color={"gray.600"}>HSN/SAC</Text> : 84500001 </Text>
                                        </Flex>
                                    </Box>
                                </Flex>
                                </Td>
                                <Td fontSize={'12px'} px={2} pl={0}>₹566.95</Td>
                                <Td fontSize={'12px'} px={2}>₹25.89</Td>
                                <Td fontSize={'12px'} px={2}>₹49.15</Td>
                                <Td fontSize={'12px'} px={2}>₹0</Td>
                                <Td fontSize={'12px'} px={2}>₹491.91</Td>
                                <Td fontSize={'12px'} px={2}>₹0 <br/>(0%)</Td>
                                <Td fontSize={'12px'} px={2}>₹44.27 <br/>(9%)</Td>
                                <Td fontSize={'12px'} px={2}>₹44.27 <br/>(9%)</Td>
                                <Td fontSize={'12px'} px={2} pr={0} textAlign={'right'}>₹580.45</Td>
                                </Tr>
                            </Tbody>
                         
                        </Table>
                    </TableContainer>
                </Box>
                {/* Net Payable Amount */}
                <Card p={4} mt={5} textAlign={'right'} bgColor={'#e54949'} style={{ pageBreakInside: 'avoid' }} >
                    <CardBody>
                        <Text color={'white'} fontSize={24} fontWeight={'semibold'}>₹1379.45</Text>
                        <Text color={'white'} fontSize={24} fontWeight={'semibold'}>Net Payable</Text>
                        <Text color={'white'} >Net Payable (In Words) :&nbsp; 
                            <Text as="span">One Thousand, Three Hundred Seventy-nine Rupees And Forty-Five Paisa</Text>
                        </Text>
                    </CardBody>
                </Card>

                {/* Certified */}
                <Card mt={5} bgColor={'blackAlpha.50'} py={10} px={5} style={{ pageBreakInside: 'avoid' }}>
                    <CardBody>
                        <Flex justifyContent={'space-evenly'}>
                        <Text fontWeight={'bold'} color={"gray.600"} p={3}>Certfied that the Particulars given above are true and correct and the amount indicated.</Text>
                        <Avatar name='Stamp'/>
                        </Flex>
                    </CardBody>
                </Card>
            </Box>           
        </Box>
        <style>
          {`@page {
            size: auto;
            margin: 1cm;
            @top-center {
              content: "Date: " counter(page);
            }
          }`}
        </style>
    </Box>
    </>
  )
}



export default Invoice