import Layout from "../../components/layout";
import { Box, Grid, GridItem, Text } from "@chakra-ui/react";
import axios from "axios";

export default function Receipts({ tp }) {
  const capitalizeFirstChar = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  console.log(tp);

  return (
    <Layout>
      <Box w="100%" mt="40px" display="flex" justifyContent="center">
        <Box w="100%" borderRadius="10px" p="20px" w="50%" bg="#143E56">
          <Text>Receipts</Text>
          {tp &&
            tp.map((d) => (
              <Box
                key={d._id}
                display="flex"
                w="100%"
                mt="20px"
                p="10px"
                bg="white"
                color="black"
              >
                <Box w="100%" fontSize="sm">
                  <Text>
                    ======================= RECEIPT ======================
                  </Text>
                  <Text textAlign="center">{d.name}</Text>
                  <Grid templateColumns="repeat(2, 1fr)" gap={1}>
                    <Text>Departure City:</Text>
                    <Text>{capitalizeFirstChar(d.departureCity)}</Text>

                    <Text>Destination City:</Text>
                    <Text>{capitalizeFirstChar(d.destinationCity)}</Text>
                  </Grid>
                  <Text>
                    ------------------------------------------------------------------------------------------
                  </Text>
                  <Grid templateColumns="repeat(2, 1fr)" gap={1}>
                    <Text>Booking Date:</Text>
                    <Text>{d.bookingDate}</Text>

                    <Text>Departure Date:</Text>
                    <Text>{d.departureDate}</Text>

                    <Text>Arrival Date:</Text>
                    <Text>{d.arrivalDate}</Text>

                    <Text>Tour Duratoin:</Text>
                    <Text>{d.tourDuration} days</Text>
                  </Grid>
                  <Text>
                    ------------------------------------------------------------------------------------------
                  </Text>
                  <Grid templateColumns="repeat(2,1fr)" gap={1}>
                    <>
                      <Text>Accommodation:</Text>
                      <Text>
                        ${d.hotelRoomExpensePerPerson * d.numberOfRooms}
                      </Text>
                      <Text>No. of rooms:</Text>
                      <Text>{d.numberOfRooms}</Text>
                    </>
                    <>
                      <Text>Transport:</Text>
                      <Text>${d.transportExpensePerPerson}</Text>
                    </>

                    <Text>Food Expense:</Text>
                    <Text>${d.foodPrice}</Text>
                  </Grid>
                  <Text>
                    ------------------------------------------------------------------------------------------
                  </Text>
                  <Grid templateColumns="repeat(2, 1fr)" gap={1}>
                    <Text>Total Price:</Text>
                    <Text>${d.price}</Text>
                  </Grid>
                  <Text>
                    ===================================================
                  </Text>
                </Box>
              </Box>
            ))}
        </Box>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  let tp;
  const currentUserResponse = await axios.get(
    "http://127.0.0.1:8000/getCurrentUser"
  );
  const email = currentUserResponse.data[0].email;
  const userResponse = await axios.post(
    "http://127.0.0.1:8000/findUserUsingEmail",
    { email: email }
  );
  try {
    const receiptResponse = await axios.post(
      "http://127.0.0.1:8000/getTourPackageReceipts",
      { userId: userResponse.data._id }
    );
    tp = receiptResponse.data;
  } catch (error) {
    tp = null;
    console.log(error);
  }

  return {
    props: {
      tp,
    },
  };
}
