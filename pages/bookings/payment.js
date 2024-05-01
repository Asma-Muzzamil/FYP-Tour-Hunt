import {
  Box,
  Divider,
  HStack,
  Text,
  VStack,
  Tabs,
  TabList,
  Tab,
  TabPanel,
  TabPanels,
  FormControl,
  FormLabel,
  Input,
  Image,
  Button,
  useBreakpointValue,
  useToast,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import {
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import axios from "axios";
import { useRouter } from "next/router";
import Layout from "../../components/layout";

export default function Payment() {
  const stripe = useStripe();
  const elements = useElements();
  const [userId, setUserId] = useState();
  const [sellerId, setSellerId] = useState();
  const [serviceId, setServiceId] = useState();
  const [serviceType, setServiceType] = useState();
  const [serviceName, setServiceName] = useState();
  const [buyerName, setBuyerName] = useState();
  const [sellerName, setSellerName] = useState();
  const [buyerEmail, setBuyerEmail] = useState();
  const [sellerEmail, setSellerEmail] = useState();
  const [amount, setAmount] = useState(0);
  const [fullName, setFullName] = useState(""); // Added state for Full Name
  const isMobile = useBreakpointValue({
    base: true,
    sm: true,
    md: false,
    lg: false,
    xl: false,
  });
  const toast = useToast();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handlePayNow = async () => {
    if (!stripe || !elements) {
      return;
    }

    const cardElement = elements.getElement(CardNumberElement);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
    });

    if (error) {
      console.log(error);
      toast({
        title: error.type,
        description: error.code,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } else {
      // Payment successful, proceed with saving payment details
      try {
        await axios.post("http://127.0.0.1:8000/savePayment", {
          serviceId,
          serviceType,
          serviceName,
          userId,
          amount,
          status: "not reviewed",
          fullName, // Include Full Name in the payment data
        });
        await axios.post("http://127.0.0.1:8000/saveBooking", {
          buyerId: userId,
          sellerId,
          serviceId,
          serviceName,
          buyerName,
          sellerName,
          buyerEmail,
          sellerEmail,
          serviceType,
          amountPaid: amount,
        });
        await axios.post("http://127.0.0.1:8000/savePurchasedService", {
          buyerId: userId,
          sellerId,
          serviceId,
          serviceName,
          buyerName,
          sellerName,
          buyerEmail,
          sellerEmail,
          serviceType,
          amountPaid: amount,
        });
        const tp = JSON.parse(localStorage.getItem("tpReceipt"));
        console.log(tp);
        if (tp) {
          await axios.post("http://127.0.0.1:8000/saveTourPackageReceipt", {
            userId: tp.userId,
            name: tp.name,
            departureCity: tp.departureCity,
            destinationCity: tp.destinationCity,
            bookingDate: tp.bookingDate,
            departureDate: tp.departureDate,
            arrivalDate: tp.arrivalDate,
            tourDuration: tp.tourDuration,
            hotelRoomExpensePerPerson: tp.hotelRoomExpensePerPerson,
            numberOfRooms: tp.numberOfRooms,
            transportExpensePerPerson: tp.transportExpensePerPerson,
            foodPrice: tp.foodPrice,
            price: tp.price,
          });
        }
        toast({
          title: "Payment Successfull!",
          status: "success",
          isClosable: true,
          duration: 1000,
        });
        router.push("../results");
      } catch (error) {
        console.log(error);
      }
    }
  };

  useEffect(() => {
    const getData = async () => {
      const response = await axios.post(
        "http://127.0.0.1:8000/findUserUsingEmail",
        {
          email: localStorage.getItem("currentUser"),
        }
      );
      const sellerResponse = await axios.post(
        "http://127.0.0.1:8000/getUserDetails",
        {
          userId: JSON.parse(localStorage.getItem("currentService")).service
            .userId,
        }
      );
      console.log(response.data);
      setUserId(response.data._id);
      setBuyerName(response.data.username);
      setBuyerEmail(response.data.email);
      setSellerName(sellerResponse.data.username);
      setSellerEmail(sellerResponse.data.email);
      setSellerId(
        JSON.parse(localStorage.getItem("currentService")).service.userId
      );
      setServiceId(
        JSON.parse(localStorage.getItem("currentService")).service._id
      );
      setServiceType(
        JSON.parse(localStorage.getItem("currentService")).serviceType
      );
      setServiceName(
        JSON.parse(localStorage.getItem("currentService")).serviceName
      );
      setAmount(
        JSON.parse(localStorage.getItem("currentService")).service.price ||
          localStorage.getItem("paymentPrice")
      );
    };
    if (localStorage.getItem("currentUser") === null) {
      router.push("../login");
    } else {
      getData();
      setIsLoggedIn(true);
    }
  }, []);

  const handleFullNameChange = (e) => {
    // Remove non-alphabet characters using a regular expression
    const formattedValue = e.target.value.replace(/[^a-zA-Z ]/g, "");
    setFullName(formattedValue);
  };

  return (
    isLoggedIn && (
      <Layout>
        <Box
          style={isMobile ? { fontSize: "small" } : { fontSize: "large" }}
          display="flex"
          justifyContent="center"
          color="white"
        >
          <Box className="col-sm-10 col-md-8 col-lg-8">
            <VStack
              className="col-sm-12"
              p="20px"
              borderRadius="10px"
              mt="20px"
              w="100%"
              bg="#143E56"
            >
              <HStack w="100%" justifyContent="space-between">
                <Text fontSize="larger" mb="0">
                  Payment
                </Text>
                <Text>Total Amount: ${amount}</Text>
              </HStack>
              <Divider></Divider>
              <Tabs w="100%" isLazy variant="soft-rounded">
                <TabList>
                  <Tab
                    borderRadius="10px"
                    _selected={{ bg: "#2A656D", color: "white" }}
                  >
                    Credit Card
                  </Tab>
                  <Tab
                    borderRadius="10px"
                    _selected={{ bg: "#2A656D", color: "white" }}
                  >
                    Debit Card
                  </Tab>
                </TabList>
                <TabPanels>
                  <TabPanel>
                    <VStack alignItems="flex-start" w="100%">
                      <Text fontSize="larger">Credit Card</Text>
                      <Text fontSize="small">
                        We accept credit card with Visa and MasterCard logo
                      </Text>
                      <FormControl mt="20px" isRequired>
                        <FormLabel pl="10px">Cardholder's Full Name*</FormLabel>
                        <Input
                          borderRadius="10px"
                          p="20px"
                          variant="flushed"
                          type="text"
                          placeholder="Full Name on card"
                          color="white"
                          value={fullName}
                          onChange={handleFullNameChange} // Handle Full Name change
                        />
                      </FormControl>
                      <FormControl
                        borderBottom="1px"
                        mt="20px"
                        borderRadius="10px"
                        pb="10px"
                        pl="10px"
                        isRequired
                      >
                        <FormLabel>Card Number*</FormLabel>
                        <CardNumberElement
                          options={{
                            style: {
                              base: {
                                color: "white",
                                fontFamily: "Roboto, sans-serif",
                                fontSize: "16px",
                                "::placeholder": {
                                  color: "gray",
                                },
                              },
                            },
                          }}
                        />
                      </FormControl>
                      {/* <Divider /> */}
                      <FormControl
                        borderBottom="1px"
                        borderRadius="10px"
                        pb="10px"
                        pl="10px"
                        mt="20px"
                        isRequired
                      >
                        <FormLabel>Expiration Date:*</FormLabel>
                        <CardExpiryElement
                          options={{
                            style: {
                              base: {
                                color: "white",
                                fontFamily: "Roboto, sans-serif",
                                fontSize: "16px",
                                "::placeholder": {
                                  color: "gray",
                                },
                              },
                            },
                          }}
                        />
                      </FormControl>
                      <FormControl
                        borderBottom="1px"
                        borderRadius="10px"
                        pb="10px"
                        pl="10px"
                        mt="20px"
                        isRequired
                      >
                        <FormLabel>CVC*</FormLabel>
                        <CardCvcElement
                          options={{
                            style: {
                              base: {
                                color: "white",
                                fontFamily: "Roboto, sans-serif",
                                fontSize: "16px",
                                "::placeholder": {
                                  color: "gray",
                                },
                              },
                            },
                          }}
                        />
                      </FormControl>
                      <Button
                        rightIcon={
                          <Image src="/images/shopping-cart.png" h="20px" />
                        }
                        mt="20px"
                        bg="#2A656D"
                        color="white"
                        _hover={{ opacity: 0.5 }}
                        onClick={handlePayNow}
                      >
                        Pay Now
                      </Button>
                    </VStack>
                  </TabPanel>
                  <TabPanel>
                    <VStack alignItems="flex-start" w="100%">
                      <Text fontSize="larger">Debit Card</Text>
                      <Text fontSize="small">
                        We accept debit card with Visa and MasterCard logo
                      </Text>
                      <FormControl mt="20px" isRequired>
                        <FormLabel pl="10px">Cardholder's Full Name*</FormLabel>
                        <Input
                          borderRadius="10px"
                          p="20px"
                          variant="flushed"
                          type="text"
                          placeholder="Full Name on card"
                          color="white"
                          value={fullName}
                          onChange={handleFullNameChange} // Handle Full Name change
                        />
                      </FormControl>
                      <FormControl
                        borderBottom="1px"
                        borderRadius="10px"
                        pb="10px"
                        pl="10px"
                        mt="20px"
                        isRequired
                      >
                        <FormLabel>Card Number*</FormLabel>
                        <CardNumberElement
                          options={{
                            style: {
                              base: {
                                color: "white",
                                fontFamily: "Roboto, sans-serif",
                                fontSize: "16px",
                                "::placeholder": {
                                  color: "gray",
                                },
                              },
                            },
                          }}
                        />
                      </FormControl>
                      <FormControl
                        borderBottom="1px"
                        borderRadius="10px"
                        pb="10px"
                        pl="10px"
                        mt="20px"
                        isRequired
                      >
                        <FormLabel>Expiration Date:*</FormLabel>
                        <CardExpiryElement
                          options={{
                            style: {
                              base: {
                                color: "white",
                                fontFamily: "Roboto, sans-serif",
                                fontSize: "16px",
                                "::placeholder": {
                                  color: "gray",
                                },
                              },
                            },
                          }}
                        />
                      </FormControl>
                      <FormControl
                        borderBottom="1px"
                        borderRadius="10px"
                        pb="10px"
                        pl="10px"
                        mt="20px"
                        isRequired
                      >
                        <FormLabel>CVC*</FormLabel>
                        <CardCvcElement
                          options={{
                            style: {
                              base: {
                                color: "white",
                                fontFamily: "Roboto, sans-serif",
                                fontSize: "16px",
                                "::placeholder": {
                                  color: "gray",
                                },
                              },
                            },
                          }}
                        />
                      </FormControl>
                      <Button
                        rightIcon={
                          <Image src="/images/shopping-cart.png" h="20px" />
                        }
                        mt="20px"
                        bg="#2A656D"
                        color="white"
                        _hover={{ opacity: 0.5 }}
                        onClick={handlePayNow}
                      >
                        Pay Now
                      </Button>
                    </VStack>
                  </TabPanel>
                </TabPanels>
              </Tabs>
            </VStack>
          </Box>
        </Box>
      </Layout>
    )
  );
}
