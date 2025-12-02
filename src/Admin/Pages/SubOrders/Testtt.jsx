import React, { useEffect, useState } from 'react';
import { Flex, Heading, Text, VStack } from '@chakra-ui/react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import axios from 'axios';

const Testtt = () => {
    const [timelineData, setTimelineData] = useState([]);
    useEffect(() => {
        axios.get('http://localhost:3004/timeline') // Replace with your API endpoint
          .then(response => {
            setTimelineData(response.data);
          })
          .catch(error => {
            console.error(error);
          });
      }, []);
   
      const iconStyles = {
        background: 'rgb(131,133,135)',
        width: '15px',
        height: '15px',
        left: '16.2px',
        top: '24.5px',
        boxShadow: 'unset',
        zIndex: 1
    }

  return (
    <VStack spacing={4} align="stretch">
    <VerticalTimeline>
      {timelineData.map((event, index) => (
        <VerticalTimelineElement
          key={index}
          // date={event.date}
          dateClassName="timeline-date"
          // iconStyle={{ background: event.iconColor, color: 'black' }}
          iconStyle={iconStyles}
        >
    <Heading as="h6" h={'18px'} size="sm" mb="2" color={"black"} textAlign={"left"}>{event.date}</Heading>
         {event.activityLogs?.map((e,i)=>{
                                        return (
                                            <Flex justifyContent={'space-between'} >
                                <Flex alignItems={"left"} flexDirection="column" gap="20px" mb="7px">
                              <Text as={'span'} key={i}  color={"black"} textAlign={"left"} fontSize={"14px"}>{e.activity} </Text>
                              </Flex>

                                <Flex alignItems={'end'}>
                                <Text as={'span'} key={i} color={"black"}>{e.log}</Text>
                            </Flex>
</Flex>
                                        )
                                    })}
        </VerticalTimelineElement>
      ))}
    </VerticalTimeline>
  </VStack>
)
  
}

export default Testtt