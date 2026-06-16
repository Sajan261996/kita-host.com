import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import EventIcon from "@mui/icons-material/Event";
import GroupsIcon from "@mui/icons-material/Groups";
import LocationOnIcon from "@mui/icons-material/LocationOn";

import { useNavigate } from "react-router-dom";

function Events() {
  const navigate = useNavigate();

  const events = [
    {
      id: 1,
      title: "Weekend Hiking Adventure",
      date: "15 Sept 2026",
      location: "Green Valley Trails",
      members: 18,
      status: "Active",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    },
    {
      id: 2,
      title: "Community Meetup",
      date: "20 Sept 2026",
      location: "Downtown Hub",
      members: 42,
      status: "Upcoming",
      image:
        "https://images.unsplash.com/photo-1511578314322-379afb476865",
    },
    {
      id: 3,
      title: "Startup Networking",
      date: "28 Sept 2026",
      location: "Business Center",
      members: 65,
      status: "Popular",
      image:
        "https://images.unsplash.com/photo-1515169067868-5387ec356754",
    },
  ];

  return (
    <Box>
      {/* Header */}
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={1}
      >
        Events
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Manage and monitor all your hosted events.
      </Typography>

      {/* Stats */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#2563eb,#60a5fa)",
              color: "white",
            }}
          >
            <CardContent>
              <Typography>Total Events</Typography>
              <Typography variant="h3">
                24
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#10b981,#34d399)",
              color: "white",
            }}
          >
            <CardContent>
              <Typography>Participants</Typography>
              <Typography variant="h3">
                487
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#7c3aed,#a78bfa)",
              color: "white",
            }}
          >
            <CardContent>
              <Typography>Invitation Rate</Typography>
              <Typography variant="h3">
                92%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search */}
      <Card sx={{ p: 2, mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search events..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Card>

      {/* Event Cards */}
      <Grid container spacing={3}>
        {events.map((event) => (
          <Grid item xs={12} md={6} lg={4} key={event.id}>
            <Card
              sx={{
                borderRadius: 4,
                overflow: "hidden",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 10,
                },
              }}
            >
              <img
                src={event.image}
                alt={event.title}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <CardContent>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={2}
                >
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                  >
                    {event.title}
                  </Typography>

                  <Chip
                    label={event.status}
                    color="primary"
                    size="small"
                  />
                </Box>

                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  mb={1}
                >
                  <EventIcon
                    fontSize="small"
                    color="action"
                  />
                  <Typography>
                    {event.date}
                  </Typography>
                </Box>

                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  mb={1}
                >
                  <LocationOnIcon
                    fontSize="small"
                    color="action"
                  />
                  <Typography>
                    {event.location}
                  </Typography>
                </Box>

                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  mb={3}
                >
                  <GroupsIcon
                    fontSize="small"
                    color="action"
                  />
                  <Typography>
                    {event.members} Participants
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  sx={{
                    borderRadius: 3,
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                  onClick={() =>
                    navigate(`/events/${event.id}`)
                  }
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Events;