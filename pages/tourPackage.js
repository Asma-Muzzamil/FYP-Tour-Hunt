import { useRouter } from "next/router";
import Layout from "../components/layout";
import styles from "../styles/TourPackage.module.css";
import { useEffect, useState } from "react";
import {
  Button,
  HStack,
  MenuButton,
  Switch,
  Text,
  VStack,
  Grid,
  GridItem,
  Box,
  Input,
  useToast,
} from "@chakra-ui/react";
import axios from "axios";

export default function TourPackage() {
  const [isFood, setIsFood] = useState(false);
  const [isTransport, setIsTransport] = useState(false);
  const [isTransportAvailed, setIsTransportAvailed] = useState(true);
  const [isAccommodation, setIsAccommodation] = useState(false);
  const [isAccommodationAvailed, setIsAccommodationAvailed] = useState(true);
  const [isBill, setIsBill] = useState(false);
  const [rooms, setRooms] = useState(1);
  const router = useRouter();
  const [tp, setTp] = useState();
  const [currentlyActive, setCurrentlyActive] = useState("Overview");
  const [departureDate, setDepartureDate] = useState("");
  const [bookingDate, setBookingDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [tourDuration, setTourDuration] = useState(0);
  const toast = useToast();

  const calculateArrivalDate = (selectedDate) => {
    const arrivalDate = new Date(selectedDate); // Create a new Date object based on selectedDate
    arrivalDate.setDate(arrivalDate.getDate() + tourDuration); // Add 4 days to the selectedDate
    return arrivalDate.toISOString().split("T")[0]; // Convert arrivalDate to "yyyy-mm-dd" format
  };
  const [arrivalDate, setArrivalDate] = useState("");

  useEffect(() => {
    setTp(JSON.parse(localStorage.getItem("currentService")).service);
    setTourDuration(
      JSON.parse(localStorage.getItem("currentService")).service.tourDuration
    );
    console.log(JSON.parse(localStorage.getItem("currentService")).service);

    return () => {
      localStorage.removeItem("currentlyActive");
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("currentlyActive", currentlyActive);
  }, [currentlyActive]);

  function calculateTotal() {
    let sum = 0;
    sum +=
      isAccommodationAvailed &&
      parseFloat(tp.hotelRoomExpensePerPerson) * rooms;
    sum += isTransportAvailed && parseFloat(tp.transportExpensePerPerson);
    sum += parseFloat(tp.foodPrice);

    return sum;
  }

  const capitalizeFirstChar = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const handleBookNow = async () => {
    if (departureDate === "") {
      toast({
        title: "Please select your departure date!",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    const currentUserResponse = await axios.get(
      "http://127.0.0.1:8000/getCurrentUser"
    );
    const email = currentUserResponse.data[0].email;
    const userResponse = await axios.post(
      "http://127.0.0.1:8000/findUserUsingEmail",
      { email: email }
    );
    console.log("this is response", userResponse.data.userId)
    const userId = userResponse.data.userId;
    localStorage.setItem(
      "tpReceipt",
      JSON.stringify({
        userId,
        name: tp.name,
        departureCity: tp.departureCity,
        destinationCity: tp.city,
        bookingDate,
        departureDate,
        arrivalDate,
        tourDuration,
        hotelRoomExpensePerPerson:
          isAccommodationAvailed && tp.hotelRoomExpensePerPerson,
        numberOfRooms: isAccommodationAvailed && rooms,
        transportExpensePerPerson:
          isTransportAvailed && tp.transportExpensePerPerson,
        foodPrice: tp.foodPrice,
        price: tp.price,
      })
    );

    router.push("../bookings/payment");
  };

  return (
    <Layout>
      {tp && (
        <HStack alignItems="flex-start">
          <Grid
            mt="200px"
            w="20%"
            textAlign="center"
            templateColumns="repeat(1, 1fr)"
            gap={0.5}
            display="none"
          >
            <Text
              w="100%"
              cursor="pointer"
              _hover={{ opacity: 0.5 }}
              bg="#143E56"
              pt="10px"
              p="15px 35px"
              onClick={() => setCurrentlyActive("Overview")}
              opacity={currentlyActive === "Overview" ? 0.5 : 1}
            >
              Overview
            </Text>
            <Text
              cursor="pointer"
              _hover={{ opacity: 0.5 }}
              bg="#143E56"
              pt="10px"
              p="15px 25px"
              onClick={() => setCurrentlyActive("Inclusions")}
              opacity={currentlyActive === "Inclusions" ? 0.5 : 1}
            >
              Inclusions
            </Text>
            <Text
              cursor="pointer"
              _hover={{ opacity: 0.5 }}
              bg="#143E56"
              pt="10px"
              p="15px 25px"
              onClick={() => setCurrentlyActive("Exclusions")}
              opacity={currentlyActive === "Exclusions" ? 0.5 : 1}
            >
              Exclusions
            </Text>
            <Text
              cursor="pointer"
              _hover={{ opacity: 0.5 }}
              bg="#143E56"
              pt="10px"
              p="15px 25px"
              onClick={() => setCurrentlyActive("Map")}
              opacity={currentlyActive === "Map" ? 0.5 : 1}
            >
              Map
            </Text>
            <Text
              cursor="pointer"
              _hover={{ opacity: 0.5 }}
              bg="#143E56"
              pt="10px"
              p="15px 25px"
              onClick={() => setCurrentlyActive("Images")}
              opacity={currentlyActive === "Images" ? 0.5 : 1}
            >
              Images
            </Text>
          </Grid>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              width: "57%",
              marginLeft: "200px",
              backgroundColor: "#1F516D",
              fontSize: "small",
            }}
          >
            <div
              style={{
                backgroundColor: "#143E56",
                marginTop: "2%",
                padding: 30,
                borderRadius: 10,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <div style={{ paddingRight: 40 }}>
                  <img
                    src="/images/Murree.jpg"
                    style={{ height: 270, borderRadius: 10 }}
                  />
                </div>
                <div
                  style={{
                    fontWeight: "bold",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ padding: 5 }}>
                    <p>
                      <b>Company: {tp.businessName}</b>
                    </p>
                  </div>
                  <div style={{ padding: 5 }}>
                    <p>
                      <b>Package Name: </b>
                      {tp.name}
                    </p>
                  </div>
                  <div style={{ padding: 5 }}>
                    <p>
                      Departure City: {capitalizeFirstChar(tp.departureCity)}
                    </p>
                  </div>
                  <div style={{ padding: 5 }}>
                    <p>
                      Destination:{" "}
                      {capitalizeFirstChar(tp.destination) +
                        ", " +
                        capitalizeFirstChar(tp.city) +
                        ", " +
                        capitalizeFirstChar(tp.province)}
                    </p>
                  </div>
                  <div style={{ padding: 5 }}>
                    <p>
                      <b>Tour Duration: </b>
                      {tourDuration} days
                    </p>
                  </div>
                  <div style={{ padding: 5 }}>
                    <p>Price: ${calculateTotal()}</p>
                  </div>
                </div>
              </div>
              <div style={{ paddingTop: 20, paddingBottom: 20 }}>
                {currentlyActive === "Overview" && (
                  <>
                    <Text>Please select your departure date</Text>
                    <Input
                      type="date"
                      variant="flushed"
                      padding="10px"
                      borderRadius="10px"
                      value={departureDate}
                      min={bookingDate}
                      onChange={(e) => {
                        setDepartureDate(e.target.value);
                        setArrivalDate(calculateArrivalDate(e.target.value));
                      }}
                    />
                    <p style={{ fontSize: "large", fontWeight: "bold" }}>
                      Services
                    </p>
                    {/* food select box */}
                    {!isFood ? (
                      <div
                        className={styles.selectBox}
                        onClick={() => {
                          setIsFood(true);
                        }}
                      >
                        <div>
                          <p>Food</p>
                        </div>
                        <div>
                          <img
                            src="/images/down.png"
                            style={{ height: 20, width: 20 }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div
                          className={styles.droppedBox}
                          onClick={() => {
                            setIsFood(false);
                          }}
                        >
                          <div>
                            <p>Food</p>
                          </div>
                          <div>
                            <img
                              src="/images/arrow-up.png"
                              style={{ height: 20, width: 20 }}
                            />
                          </div>
                        </div>
                        <div
                          style={{
                            backgroundColor: "#1F516D",
                            padding: 20,
                            fontWeight: "bold",
                            display: "flex",
                            flexDirection: "column",
                            gap: 5,
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                            }}
                          >
                            <p>Breakfast:</p>
                            <p>{tp.breakfast}</p>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                            }}
                          >
                            <p>Lunch:</p>
                            <p>{tp.lunch}</p>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                            }}
                          >
                            <p>Dinner:</p>
                            <p>{tp.dinner}</p>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                            }}
                          >
                            <p>Charges:</p>
                            <p>${tp.foodPrice}</p>
                          </div>
                        </div>
                      </div>
                    )}
                    {/* transport select box */}
                    {!isTransport ? (
                      <div style={{ marginTop: "3%" }}>
                        <div
                          className={styles.selectBox}
                          onClick={() => {
                            setIsTransport(true);
                          }}
                        >
                          <div>
                            <p>Transport</p>
                          </div>
                          <div>
                            <img
                              src="/images/down.png"
                              style={{ height: 20, width: 20 }}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div style={{ marginTop: "3%" }}>
                        <div>
                          <div
                            className={styles.droppedBox}
                            onClick={() => {
                              setIsTransport(false);
                            }}
                          >
                            <div>
                              <p>Transport</p>
                            </div>
                            <div>
                              <img
                                src="/images/arrow-up.png"
                                style={{ height: 20, width: 20 }}
                              />
                            </div>
                          </div>
                          <div
                            style={{
                              backgroundColor: "#1F516D",
                              padding: 20,
                              fontWeight: "bold",
                              display: "flex",
                              flexDirection: "column",
                              gap: 5,
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Company:</p>
                              <p>{tp.transportCompanyName}</p>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Charges:</p>
                              <p>${tp.transportExpensePerPerson}</p>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Transport type:</p>
                              <p>{tp.transportType}</p>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Avail:</p>
                              <Switch
                                defaultChecked={isTransportAvailed}
                                onChange={() =>
                                  setIsTransportAvailed(!isTransportAvailed)
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {/* Accommodation section */}
                    {!isAccommodation ? (
                      <div style={{ marginTop: "3%" }}>
                        <div
                          className={styles.selectBox}
                          onClick={() => {
                            setIsAccommodation(true);
                          }}
                        >
                          <div>
                            <p>Accommodation</p>
                          </div>
                          <div>
                            <img
                              src="/images/down.png"
                              style={{ height: 20, width: 20 }}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div style={{ marginTop: "3%" }}>
                        <div>
                          <div
                            className={styles.droppedBox}
                            onClick={() => {
                              setIsAccommodation(false);
                            }}
                          >
                            <div>
                              <p>Accommodation</p>
                            </div>
                            <div>
                              <img
                                src="/images/arrow-up.png"
                                style={{ height: 20, width: 20 }}
                              />
                            </div>
                          </div>
                          <div
                            style={{
                              backgroundColor: "#1F516D",
                              padding: 20,
                              fontWeight: "bold",
                              display: "flex",
                              flexDirection: "column",
                              gap: 5,
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Name:</p>
                              <p>{tp.hotelCompanyName}</p>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Price per person:</p>
                              <p>${tp.hotelRoomExpensePerPerson}</p>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Rooms:</p>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  width: "12%",
                                }}
                              >
                                <img
                                  onClick={() => {
                                    if (rooms !== 1) setRooms(rooms - 1);
                                  }}
                                  src="/images/minus.png"
                                  style={{ width: 10, height: 10 }}
                                />
                                <p>{rooms}</p>
                                <img
                                  onClick={() => {
                                    if (rooms < 2) setRooms(rooms + 1);
                                  }}
                                  src="/images/plus.png"
                                  style={{ width: 10, height: 10 }}
                                />
                              </div>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Avail:</p>
                              <Switch
                                defaultChecked={isAccommodationAvailed}
                                onChange={() =>
                                  setIsAccommodationAvailed(
                                    !isAccommodationAvailed
                                  )
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {/* bill section */}
                    {!isBill ? (
                      <div style={{ marginTop: "3%" }}>
                        <div
                          className={styles.selectBox}
                          onClick={() => {
                            setIsBill(true);
                          }}
                        >
                          <div>
                            <p>Bill</p>
                          </div>
                          <div>
                            <img
                              src="/images/down.png"
                              style={{ height: 20, width: 20 }}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div style={{ marginTop: "3%" }}>
                        <div>
                          <div
                            className={styles.droppedBox}
                            onClick={() => {
                              setIsBill(false);
                            }}
                          >
                            <div>
                              <p>Bill</p>
                            </div>
                            <div>
                              <img
                                src="/images/arrow-up.png"
                                style={{ height: 20, width: 20 }}
                              />
                            </div>
                          </div>
                          <div
                            style={{
                              backgroundColor: "#1F516D",
                              width: "50%",
                              padding: 20,
                              fontWeight: "bold",
                              display: "flex",
                              flexDirection: "column",
                              gap: 5,
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Food:</p>
                              <p>${tp.foodPrice}</p>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Transport:</p>
                              <p>${tp.transportExpensePerPerson}</p>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Accommodation:</p>
                              <p>${tp.hotelRoomExpensePerPerson}</p>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <p>Total:</p>
                              <p>${calculateTotal()}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
                <div style={{ marginTop: "3%" }}>
                  <Button
                    onClick={handleBookNow}
                    bg="#2A656D"
                    color="white"
                    size="sm"
                    _hover={{ opacity: 0.5 }}
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <Box mt="130px" w="20%" p="10px" bg="white" color="black">
            <Box fontSize="sm">
              <Text>======= RECEIPT =======</Text>
              <Text textAlign="center">{tp.name}</Text>
              <Grid templateColumns="repeat(2, 1fr)" gap={1}>
                <Text>Departure City:</Text>
                <Text>{capitalizeFirstChar(tp.departureCity)}</Text>

                <Text>Destination City:</Text>
                <Text>{capitalizeFirstChar(tp.city)}</Text>
              </Grid>
              <Text>----------------------------------</Text>
              <Grid templateColumns="repeat(2, 1fr)" gap={1}>
                <Text>Booking Date:</Text>
                <Text>{bookingDate}</Text>

                <Text>Departure Date:</Text>
                <Text>{departureDate}</Text>

                <Text>Arrival Date:</Text>
                <Text>{arrivalDate}</Text>

                <Text>Tour Duratoin:</Text>
                <Text>{tourDuration} days</Text>
              </Grid>
              <Text>----------------------------------</Text>
              <Grid templateColumns="repeat(2,1fr)" gap={1}>
                {isAccommodationAvailed && (
                  <>
                    <Text>Accommodation:</Text>
                    <Text>${tp.hotelRoomExpensePerPerson * rooms}</Text>
                    <Text>No. of rooms:</Text>
                    <Text>{rooms}</Text>
                  </>
                )}
                {isTransportAvailed && (
                  <>
                    <Text>Transport:</Text>
                    <Text>${tp.transportExpensePerPerson}</Text>
                  </>
                )}

                <Text>Food Expense:</Text>
                <Text>${tp.foodPrice}</Text>
              </Grid>
              <Text>----------------------------------</Text>
              <Grid templateColumns="repeat(2, 1fr)" gap={1}>
                <Text>Total Price:</Text>
                <Text>${calculateTotal()}</Text>
              </Grid>
              <Text>====================</Text>
            </Box>
          </Box>
        </HStack>
      )}
    </Layout>
  );
}
