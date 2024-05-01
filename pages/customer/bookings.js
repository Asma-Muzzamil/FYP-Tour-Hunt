import { Box, Grid, GridItem, Text } from "@chakra-ui/react";
import Layout from "../../components/layout";
import axios from "axios";

export default function Bookings({ data }) {
  return (
    <Layout>
      <Box w="100%" mt="40px" display="flex" justifyContent="center">
        <Box borderRadius="10px" p="20px" w="70%" bg="#143E56">
          <Text>Bookings</Text>

          {data &&
            data.map((d) => (
              <Box
                key={d._id}
                p="20px"
                mt="10px"
                borderRadius="10px"
                w="100%"
                bg="#1F516D"
              >
                <Grid templateColumns="repeat(2,1fr)" gap={0.1}>
                  <GridItem>
                    <b>Service Type:</b>
                  </GridItem>
                  <GridItem>
                    <Text>{d.serviceType}</Text>
                  </GridItem>
                  <GridItem>
                    <b>Service Name:</b>
                  </GridItem>
                  <GridItem>
                    <Text>{d.serviceName}</Text>
                  </GridItem>
                  <GridItem>
                    <b>Seller Name:</b>
                  </GridItem>
                  <GridItem>
                    <Text>{d.sellerName}</Text>
                  </GridItem>
                  <GridItem>
                    <b>Amount Paid:</b>
                  </GridItem>
                  <GridItem>
                    <Text>${d.amountPaid}</Text>
                  </GridItem>
                  <GridItem>
                    <b>Purchase Date:</b>
                  </GridItem>
                  <GridItem>
                    <Text>{d.createdAt.split("T")[0]}</Text>
                  </GridItem>
                  <GridItem>
                    <b>Purchase Time:</b>
                  </GridItem>
                  <GridItem>
                    <Text>{d.createdAt.split("T")[1]}</Text>
                  </GridItem>
                </Grid>
              </Box>
            ))}
        </Box>
      </Box>
    </Layout>
  );
}

export async function getStaticProps() {
  let data;
  const currentUserResponse = await axios.get(
    "http://127.0.0.1:8000/getCurrentUser"
  );
  const email = currentUserResponse.data[0].email;
  const userResponse = await axios.post(
    "http://127.0.0.1:8000/findUserUsingEmail",
    { email: email }
  );
  try {
    const bookingsResponse = await axios.post(
      "http://127.0.0.1:8000/getBookings",
      { userId: userResponse.data._id }
    );
    data = bookingsResponse.data;
  } catch (error) {
    data = null;
    console.log(error);
  }

  return {
    props: {
      data,
    },
  };
}
