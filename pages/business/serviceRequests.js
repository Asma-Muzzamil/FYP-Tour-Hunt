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

export default function ServiceRequests({ pendingTourPackages }) {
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
                Request Type
              </Th>
              <Th border="0px" color="white">
                Request Name
              </Th>
              <Th border="0px" color="white">
                Request Status
              </Th>
              <Th border="0px" color="white">
                Request Time
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {pendingTourPackages.map((d) => (
              <Tr key={d._id}>
                <Td border="0px">Tour Package</Td>
                <Td border="0px">{d.name}</Td>
                <Td border="0px">{d.status}</Td>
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
  const currentUserResponse = await axios.get(
    "http://127.0.0.1:8000/getCurrentUser"
  );
  const email = currentUserResponse.data[0].email;
  const userResponse = await axios.post(
    "http://127.0.0.1:8000/findUserUsingEmail",
    { email: email }
  );
  const userId = userResponse.data._id;
  const pendingTourPackagesRequests = await axios.post(
    "http://127.0.0.1:8000/getPendingTourPackages",
    { userId }
  );
  const pendingTourPackages = pendingTourPackagesRequests.data || null;

  return {
    props: {
      pendingTourPackages,
    },
  };
}
