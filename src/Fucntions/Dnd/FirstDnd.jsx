import { Box, Button, Divider, Flex, Heading } from "@chakra-ui/react";
import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { CloseIcon } from "@chakra-ui/icons";
// import Modalcomp from "../Modal/Modal";
const finalSpaceCharacters = [
  {
    id: "gary",
    name: "Gary Goodspeed",
    thumb: "/images/gary.png",
  },
  {
    id: "cato",
    name: "Little Cato",
    thumb: "/images/cato.png",
  },
  {
    id: "kvn",
    name: "KVN",
    thumb: "/images/kvn.png",
  },
  {
    id: "mooncake",
    name: "Mooncake",
    thumb: "/images/mooncake.png",
  },
  {
    id: "quinn",
    name: "Quinn Ergon",
    thumb: "/images/quinn.png",
  },
];

const FirstDnd = () => {
  const [characters, updateCharacters] = useState(finalSpaceCharacters);
  const [isEditing, setIsEditing] = useState(false);

  function handleOnDragEnd(result) {
    // ////(result);
    if (!result.destination) return;

    const items = Array.from(characters);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    updateCharacters(items);
  }

  function handleEditClick() {
    setIsEditing(true);
    // setTempCharacters(characters);
  }

  function handleSaveClick() {
    // updateCharacters(tempCharacters);
    setIsEditing(false);
  }

  function handleDelete(i) {
    // ////(characters);
    // ////(i);
    const newchar = [...characters];
    newchar.splice(i, 1);
    // ////(newchar);
    // ////(characters);
    updateCharacters(newchar);
  }
  return (
    <Box textAlign="left" width={{ base: "80%", md: "60%", lg: "40%" }}>
      <Heading as="h3" size="xl">
        Add On Products
      </Heading>
      <br />
      <Divider />
      {isEditing ? (
        <DragDropContext onDragEnd={handleOnDragEnd}>
          <Droppable droppableId="characters">
            {(provided) => (
              <Flex
                gap="10px"
                flexDirection="column"
                {...provided.droppableProps}
                ref={provided.innerRef}
              >
                {characters.map(({ id, name, thumb }, index) => {
                  return (
                    <Draggable key={id} draggableId={id} index={index}>
                      {(provided) => (
                        <Flex
                          gap="10px"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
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
                            {id}
                          </Flex>
                          <Button
                            onClick={() => handleDelete(index)}
                            colorScheme="red"
                            padding="10px"
                            margin="auto"
                          >
                            <CloseIcon />
                          </Button>
                        </Flex>
                      )}
                    </Draggable>
                  );
                })}
                {provided.placeholder}
              </Flex>
            )}
          </Droppable>
        </DragDropContext>
      ) : (
        <Box>
          <Flex gap="10px" flexDirection="column">
            {characters.map((item, index) => (
              <Box p="4" bg="gray.200" mb="10px" borderRadius="5px">
                {item.id}
              </Box>
            ))}
          </Flex>
        </Box>
      )}
      <br />
      {isEditing ? (
        <Flex gap="10px">
          <Button onClick={handleSaveClick} colorScheme="green">
            Save
          </Button>
          {/* <Modalcomp /> */}
        </Flex>
      ) : (
        <Button onClick={handleEditClick} colorScheme="blue">
          Edit
        </Button>
      )}
    </Box>
  );
};

export default FirstDnd;
