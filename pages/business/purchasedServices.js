import Layout from "../../components/businessLayout";
import {
  Table,
  TableContainer,
  TableCaption,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Tfoot,
  Text,
} from "@chakra-ui/react";
import axios from "axios";

export default function PurchasedServices({ data }) {
  return (
    <Layout>
      <TableContainer
        p="20px"
        bg="#143E56"
        overflow="auto"
        mt="40px"
        ml="20px"
        w="75%"
        fontWeight="500"
      >
        <Text>Service Requests</Text>
        <Table variant="simple">
          {/* <TableCaption color="white">Service Requests History</TableCaption> */}
          <Thead bg="#2A656D">
            <Tr>
              <Th border="0px" color="white">
                Service Type
              </Th>
              <Th border="0px" color="white">
                Service Name
              </Th>
              <Th border="0px" color="white">
                Buyer Name
              </Th>
              <Th border="0px" color="white">
                Buyer Email
              </Th>
              <Th border="0px" color="white">
                Amount Paid
              </Th>
              <Th border="0px" color="white">
                Purchased At
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {data.map((d) => (
              <Tr key={d._id}>
                <Td border="0px">{d.serviceType}</Td>
                <Td border="0px">{d.serviceName}</Td>
                <Td border="0px">{d.buyerName}</Td>
                <Td border="0px">{d.buyerEmail}</Td>
                <Td border="0px">${d.amountPaid}</Td>
                <Td border="0px">
                  {d.createdAt &&
                    d.createdAt.split("T")[0] + " " + d.createdAt.split("T")[1]}
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Layout>
  );
}

export async function getStaticProps() {
  let data;
  let buyer;
  let seller;
  const currentUserResponse = await axios.get(
    "http://127.0.0.1:8000/getCurrentUser"
  );
  const email = currentUserResponse.data[0].email;
  const userResponse = await axios.post(
    "http://127.0.0.1:8000/findUserUsingEmail",
    { email: email }
  );
  try {
    const purchasedServicesResponse = await axios.post(
      "http://127.0.0.1:8000/getPurchasedServices",
      { userId: userResponse.data._id }
    );
    data = purchasedServicesResponse.data;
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
