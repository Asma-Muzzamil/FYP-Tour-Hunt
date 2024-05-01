import { Box, VStack, Button, HStack, Stack } from "@chakra-ui/react";
import axios from "axios";

export default function Reviewed({ reviews }) {
  console.log(reviews);
  return (
    <VStack alignItems="flex-start" w="100%">
      {reviews.length !== 0 ? (
        reviews.map((s) => (
          <Box
            key={s.serviceId}
            p="10px 20px"
            borderRadius="10px"
            bg="rgb(31, 81, 109, 0.5)"
            w="100%"
            fontSize="medium"
          >
            <Stack
              direction={["column", "row"]}
              p="5px"
              justifyContent="space-between"
            >
              <Box>
                <p>{s.serviceName}</p>
                <p>{s.serviceType}</p>
                {s.comment && <p>Review: {s.comment}</p>}
              </Box>
              <Box display="flex" alignItems="center">
                {[...Array(5)].map((_, index) => (
                  <span
                    key={index}
                    className={
                      index < s.rating
                        ? "fa fa-star rated gold"
                        : "fa fa-star not-rated"
                    }
                  ></span>
                ))}
              </Box>
            </Stack>
          </Box>
        ))
      ) : (
        <p>No reviews yet</p>
      )}
    </VStack>
  );
}
