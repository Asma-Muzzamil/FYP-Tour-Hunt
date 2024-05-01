import Layout from "../../components/adminLayout";
import { useState, useEffect } from "react";
import styles from "../../styles/Approval.module.css";
import axios from "axios";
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
  Button,
  ButtonGroup,
  useToast,
} from "@chakra-ui/react";

export default function Approval({ tourPackages }) {
  const [active, setActive] = useState("Approvals");
  const [tp, setTp] = useState(tourPackages);
  const toast = useToast();

  function handleTpApprove(d) {
    const updateData = async () => {
      await axios.post(`http://127.0.0.1:8000/editBusinessTourPackage`, {
        _id: d._id,
        name: d.name,
        departureCity: d.departureCity,
        city: d.city,
        breakfast: d.breakfast,
        lunch: d.lunch,
        dinner: d.dinner,
        transportType: d.transportType,
        hotelCompanyName: d.hotelCompanyName,
        tourDuration: d.tourDuration,
        foodPrice: d.foodPrice,
        hotelRoomExpensePerPerson: d.hotelRoomExpensePerPerson,
        transportExpensePerPerson: d.transportExpensePerPerson,
        imageUrls: d.imageUrls,
        price: d.price,
        destination: d.destination,
        province: d.province,
        country: d.country,
        status: "approved",
        userId: d.userId,
        businessName: d.businessName,
      });
      const userDetailsResponse = await axios.post(
        "http://127.0.0.1:8000/getUserDetails",
        { userId: d.userId }
      );
      const username = userDetailsResponse.data.username;
      const email = userDetailsResponse.data.email;
      const requestsHistoryResponse = await axios.post(
        "http://127.0.0.1:8000/saveRequest",
        {
          userId: d.userId,
          requestType: "Tour Package Registration",
          requestName: d.name,
          username: username,
          email: email,
          requestStatus: "Approved",
        }
      );
      toast({
        title: "Request Approved!",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      const updatedTourPackages = tourPackages.filter((t) => t._id !== d._id);
      setTp(updatedTourPackages);
    };
    updateData();
  }

  function handleTpReject(d) {
    const deleteData = async () => {
      const userDetailsResponse = await axios.post(
        "http://127.0.0.1:8000/getUserDetails",
        { userId: d.userId }
      );
      const username = userDetailsResponse.data.username;
      const email = userDetailsResponse.data.email;
      const requestsHistoryResponse = await axios.post(
        "http://127.0.0.1:8000/saveRequest",
        {
          userId: d.userId,
          requestType: "Tour Package Registration",
          requestName: d.name,
          username: username,
          email: email,
          requestStatus: "Rejected",
        }
      );
      toast({
        title: "Request Rejected!",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      await axios.delete(`http://127.0.0.1:8000/deleteTourPackage/${d._id}`);
    };
    deleteData();
  }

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
        {tp ? (
          <Text>No service requests yet</Text>
        ) : (
          <Text>Service Requests</Text>
        )}

        <Table variant="simple">
          {/* <TableCaption color="white">Service Requests History</TableCaption> */}
          <Thead bg="#2A656D">
            <Tr>
              <Th border="0px" color="white">
                Service Name
              </Th>
              <Th border="0px" color="white">
                Business Name
              </Th>
              <Th border="0px" color="white">
                Service Type
              </Th>
              <Th border="0px" color="white">
                Pricing
              </Th>
              <Th border="0px" color="white">
                City
              </Th>
              <Th border="0px" color="white">
                Province
              </Th>
              <Th border="0px" color="white">
                Country
              </Th>
              <Th border="0px" color="white">
                Request Time
              </Th>
              <Th border="0px" color="white">
                Action
              </Th>
            </Tr>
          </Thead>
          <Tbody>
            {tp.map((d) => (
              <Tr key={d._id}>
                <Td border="0px">{d.name}</Td>
                <Td border="0px">{d.businessName}</Td>
                <Td border="0px">Tour Package</Td>
                <Td border="0px">${d.price}</Td>
                <Td border="0px">{d.city}</Td>
                <Td border="0px">{d.province}</Td>
                <Td border="0px">{d.country}</Td>
                <Td border="0px">
                  {d.createdAt.split("T")[0] + " " + d.createdAt.split("T")[1]}
                </Td>
                <Td border="0px">
                  <ButtonGroup paddingTop="5px">
                    <Button
                      onClick={() => handleTpApprove(d)}
                      _hover={{ opacity: 0.5 }}
                      color="sm"
                      size="sm"
                      bg="#398D2C"
                    >
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleTpReject(d)}
                      _hover={{ opacity: 0.5 }}
                      color="sm"
                      size="sm"
                      bg="#AC3116"
                    >
                      Reject
                    </Button>
                  </ButtonGroup>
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
  const userIdResponse = await axios.post(
    "http://127.0.0.1:8000/findUserUsingEmail",
    { email }
  );
  const userId = userIdResponse.data._id;
  const tpResponse = await axios.post(
    "http://127.0.0.1:8000/getPendingBusinessTourPackages",
    { userId }
  );
  const tourPackages = tpResponse.data || null;
  return {
    props: {
      tourPackages,
    },
  };
}
