import Layout from "../../components/layout";
import {
  Box,
  VStack,
  Tabs,
  InputGroup,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Text,
  Button,
  HStack,
} from "@chakra-ui/react";
import axios from "axios";
import { useRouter } from "next/router";
import Reviewed from "./reviewed";
import { useEffect, useState } from "react";

export default function Reviews({ payments, reviews }) {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("currentUser")) {
      router.push("../login");
    } else {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    isLoggedIn && (
      <Layout>
        <Box w="100%" display="flex" justifyContent="center">
          <VStack w="100%">
            <Box bg="#143E56" borderRadius="10px" mt="20px" p="20px" w="70%">
              <Tabs w="100%" isLazy variant="soft-rounded">
                <TabList>
                  <Tab
                    borderRadius="10px"
                    _selected={{ bg: "#2A656D", color: "white" }}
                  >
                    To Review
                  </Tab>
                  <Tab
                    borderRadius="10px"
                    _selected={{ bg: "#2A656D", color: "white" }}
                  >
                    Reviewed
                  </Tab>
                </TabList>
                <TabPanels>
                  <TabPanel>
                    <VStack alignItems="flex-start" w="100%">
                      {payments.length !== 0 ? (
                        payments.map((s) => (
                          <Box
                            key={s.serviceId}
                            p="10px 20px"
                            borderRadius="10px"
                            bg="rgb(31, 81, 109, 0.5)"
                            w="100%"
                            fontSize="medium"
                          >
                            <HStack p="5px" justifyContent="space-between">
                              <Box>
                                <p>{s.serviceName}</p>
                                <p>{s.serviceType}</p>
                                <p>${s.amount}</p>
                              </Box>
                              <Button
                                bg="#2A656D"
                                _hover={{ opacity: 0.5 }}
                                color="white"
                                size="sm"
                                onClick={() => {
                                  localStorage.setItem(
                                    "currentService",
                                    JSON.stringify({
                                      serviceName: s.serviceName,
                                      serviceType: s.serviceType,
                                      serviceId: s.serviceId,
                                      amount: s.amount,
                                    })
                                  );
                                  router.push("../customer/reviewForm");
                                }}
                              >
                                Review
                              </Button>
                            </HStack>
                          </Box>
                        ))
                      ) : (
                        <p>Nothing to review</p>
                      )}
                    </VStack>
                  </TabPanel>
                  <TabPanel>
                    <Reviewed reviews={reviews} />
                  </TabPanel>
                </TabPanels>
              </Tabs>
            </Box>
          </VStack>
        </Box>
      </Layout>
    )
  );
}

export const getStaticProps = async () => {
  let payments;
  let reviews;
  const currentUserResponse = await axios.get(
    "http://127.0.0.1:8000/getCurrentUser"
  );
  const email = currentUserResponse.data[0].email;
  const userResponse = await axios.post(
    "http://127.0.0.1:8000/findUserUsingEmail",
    { email: email }
  );
  const userId = userResponse.data._id;
  try {
    const paymentsResponse = await axios.post(
      "http://127.0.0.1:8000/getNotReviewed",
      { userId }
    );
    const reviewedResponse = await axios.post(
      "http://127.0.0.1:8000/getReviews",
      { userId }
    );
    payments = paymentsResponse.data;
    reviews = reviewedResponse.data;
  } catch (error) {
    payments = 0;
  }

  return {
    props: {
      payments,
      reviews,
    },
  };
};
