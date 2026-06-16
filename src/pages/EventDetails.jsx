import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
} from "@mui/material";
import { useParams } from "react-router-dom";

function EventDetails() {
  const { id } = useParams();

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Event Details
      </Typography>

      <Card>
        <CardContent>
          <Typography variant="h5">
            Weekend Hiking Adventure
          </Typography>

          <Typography mt={2}>
            Event ID: {id}
          </Typography>

          <Typography mt={1}>
            Host: Alex Johnson
          </Typography>

          <Typography mt={1}>
            Location: Green Valley Trails
          </Typography>

          <Typography mt={1}>
            Available Spots: 8
          </Typography>

          <Button
            variant="contained"
            sx={{ mt: 3 }}
          >
            Invite Members
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default EventDetails;