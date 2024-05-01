import React, { useState, useEffect } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Layout from "../../components/businessLayout";
import { faPlus, faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import {
  AccordionItem,
  AccordionPanel,
  Box,
  Center,
  Grid,
  GridItem,
  useToast,
} from "@chakra-ui/react";
import DeleteDialog from "../../components/deleteDialog";
import {
  HStack,
  Heading,
  VStack,
  Text,
  Accordion,
  AccordionButton,
  AccordionIcon,
  Stack,
  Image,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useDisclosure } from "@chakra-ui/react";
export default function HotelDashboard({ accommodation }) {
  console.log("this is data of this page", accommodation);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [currentId, setCurrentId] = useState();
  const router = useRouter();
  let expandArray = [];
  for (let i = 0; i < accommodation.length; i++) {
    expandArray.push(false);
  }
  const [expand, setExpand] = useState(expandArray);
  const handleDelete = async (id) => {
    const response = await axios.post(
      "http://127.0.0.1:8000/deleteAccommodation",
      { id }
    );
    router.push("../business/AcoomodationDashboard");
  };

  return (
    <Layout>
      <DeleteDialog
        isOpen={isOpen}
        onClose={onClose}
        title="Delete Tour Package"
        description="Are you sure you want to delete this Accommodation details?"
        handleDelete={handleDelete}
        id={currentId}
      />
      <Box w={"80%"}>
        <Box w={"100%"} pt={"3%"} pl={"2%"} pb={"1%"} pr={"2%"}>
          <HStack spacing={4} justify="space-between">
            <Heading as={"h2"} size="md">
              Accommodation
            </Heading>
            <HStack
              onClick={() => router.push("../business/Accommodation")}
              _hover={{ opacity: 0.5 }}
              cursor="pointer"
              gap="4px"
            >
              <Image src="/images/plus.png" h="10px" />
              <Text fontSize="small">Register a New Accommodatione</Text>
            </HStack>
          </HStack>
          {accommodation.length === 0 ? (
            <Center color="white" h="100vh">
              <b>Kindly register your Accommodation service</b>
            </Center>
          ) : (
            accommodation &&
            accommodation.map((acc, i) => (
              <VStack
                mb={"2%"}
                key={acc._id}
                backgroundColor={"#143E56"}
                alignItems={"start"}
                p={"2%"}
                borderRadius="10px"
              >
                <HStack w={"100%"} fontSize="sm" justifyContent={"flex-end"}>
                  <HStack>
                    <Box
                      as="span"
                      cursor="pointer"
                      _hover={{ opacity: 0.5 }}
                      onClick={() =>
                        router.push({
                          pathname: "../business/EditAccommodation",
                          query: { id: acc._id },
                        })
                      }
                    >
                      <Image src="/images/edit.png" h="15px" />
                    </Box>
                    <Box
                      as="span"
                      cursor="pointer"
                      _hover={{ opacity: 0.5 }}
                      onClick={() => {
                        onOpen();
                        setCurrentId(acc._id);
                      }}
                    >
                      <Image src="/images/delete.png" h="15px" />
                    </Box>
                  </HStack>
                </HStack>
                <VStack w={"100%"} align={"flex-start"}>
                  <Grid templateColumns="repeat(2, 1fr)" gap={2}>
                    <GridItem>
                      <Text fontWeight="bold">Hotel Name:</Text>
                    </GridItem>
                    <GridItem>
                      <Text>{acc.hotelname}</Text>
                    </GridItem>
                    <GridItem>
                      <Text fontWeight="bold">Contact:</Text>
                    </GridItem>
                    <GridItem>
                      <Text>{acc.contact}</Text>
                    </GridItem>
                  </Grid>
                  <Accordion w={"100%"} allowToggle>
                    <AccordionItem>
                      <AccordionButton
                        onClick={() => {
                          const newExpanded = [...expand];
                          newExpanded[i] = !newExpanded[i];
                          setExpand(newExpanded);
                          console.log([expand]);
                          console.log("the diffrence above and below:", [
                            ...expand,
                          ]);
                        }}
                        pb="0"
                      >
                        <Box
                          as="span"
                          flex="1"
                          textAlign="center"
                          fontWeight={"bold"}
                        >
                          {expand[i] ? "Show Less" : "Show More"}
                        </Box>
                        <AccordionIcon />
                      </AccordionButton>
                      <AccordionPanel>
                        <Grid
                          templateColumns="repeat(2, 1fr)"
                          gap={2}
                          pt={"3%"}
                        >
                          <GridItem>
                            <Text fontWeight="bold">Location:</Text>
                          </GridItem>
                          <GridItem>
                            <Text>{acc.location}</Text>
                          </GridItem>
                          <GridItem>
                            <Text fontWeight="bold">Amenitites:</Text>
                          </GridItem>
                          <GridItem>
                            <Text>{acc.ameniti}</Text>
                          </GridItem>
                          <GridItem>
                            <Text fontWeight="bold">Price:</Text>
                          </GridItem>
                          <GridItem>
                            <Text>$ {acc.price}</Text>
                          </GridItem>
                          <GridItem>
                            <Text fontWeight="bold">Room Type:</Text>
                          </GridItem>
                          <GridItem>
                            <Text>{acc.roomType}</Text>
                          </GridItem>
                          <GridItem>
                            <Text fontWeight="bold">
                              Opening and Closing Time:
                            </Text>
                          </GridItem>
                          <GridItem>
                            <Text>{acc.time}</Text>
                          </GridItem>
                          <GridItem>
                            <Text fontWeight="bold">Service:</Text>
                          </GridItem>
                          <GridItem>
                            <Text>{acc.services}</Text>
                          </GridItem>
                          <GridItem>
                            <Text fontWeight="bold">Images:</Text>
                          </GridItem>
                          <GridItem>
                            <Stack overflow="auto" direction={["row"]}>
                              {acc.imageUrls.map((imageUrl) => (
                                <Image
                                  key={imageUrl}
                                  src={imageUrl}
                                  h="100px"
                                  borderRadius="10px"
                                />
                              ))}
                            </Stack>
                          </GridItem>
                        </Grid>
                      </AccordionPanel>
                    </AccordionItem>
                  </Accordion>
                </VStack>
              </VStack>
            ))
          )}
        </Box>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  const currentUserResponse = await axios.get(
    "http://127.0.0.1:8000/getCurrentUser"
  );
  const email = currentUserResponse.data[0].email;
  const userIdResponse = await axios.post(
    "http://127.0.0.1:8000/findUserUsingEmail",
    { email }
  );
  const userId = userIdResponse.data._id;
  const accResponse = await axios.post(
    "http://127.0.0.1:8000/getAccommodation",
    { userId }
  );
  console.log("this is response", accResponse.data);
  const accommodation = accResponse.data || null;
  return {
    props: {
      accommodation,
    },
  };
}
