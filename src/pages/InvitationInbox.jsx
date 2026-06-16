import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  Chip,
  Stack,
} from "@mui/material";

import EventIcon from "@mui/icons-material/Event";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import StarIcon from "@mui/icons-material/Star";

function InvitationInbox() {
  const invitations = [
    {
      id: 1,
      host: "Alex Johnson",
      event: "Weekend Hiking Adventure",
      location: "Green Valley Trails",
      date: "15 Sept 2026",
      match: "92%",
      avatar:
        "https://i.pravatar.cc/150?img=1",
    },
    {
      id: 2,
      host: "Sarah Wilson",
      event: "Startup Networking Night",
      location: "Business Hub",
      date: "22 Sept 2026",
      match: "88%",
      avatar:
        "https://i.pravatar.cc/150?img=5",
    },
    {
      id: 3,
      host: "Michael Lee",
      event: "Community Meetup",
      location: "City Center",
      date: "30 Sept 2026",
      match: "95%",
      avatar:
        "https://i.pravatar.cc/150?img=8",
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
        Invitation Inbox
      </Typography>

      <Typography
        color="text.secondary"
        mb={4}
      >
        Discover events where hosts have personally invited you.
      </Typography>

      {/* Summary Cards */}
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
              <Typography>
                Total Invitations
              </Typography>
              <Typography variant="h3">
                12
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
              <Typography>
                Accepted
              </Typography>
              <Typography variant="h3">
                8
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
              <Typography>
                Match Score Avg.
              </Typography>
              <Typography variant="h3">
                91%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Invitation Cards */}
      <Grid container spacing={3}>
        {invitations.map((invite) => (
          <Grid
            item
            xs={12}
            md={6}
            lg={4}
            key={invite.id}
          >
            <Card
              sx={{
                height: "100%",
                borderRadius: 4,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 10,
                },
              }}
            >
              <CardContent>
                <Box
                  display="flex"
                  alignItems="center"
                  gap={2}
                  mb={3}
                >
                  <Avatar
                    src={invite.avatar}
                    sx={{
                      width: 60,
                      height: 60,
                    }}
                  />

                  <Box>
                    <Typography
                      fontWeight="bold"
                    >
                      {invite.host}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                    >
                      Event Host
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  variant="h6"
                  fontWeight="bold"
                  mb={2}
                >
                  {invite.event}
                </Typography>

                <Stack
                  direction="row"
                  spacing={1}
                  mb={2}
                >
                  <Chip
                    icon={<StarIcon />}
                    label={`${invite.match} Match`}
                    color="success"
                  />
                </Stack>

                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  mb={1}
                >
                  <EventIcon
                    fontSize="small"
                  />
                  <Typography>
                    {invite.date}
                  </Typography>
                </Box>

                <Box
                  display="flex"
                  alignItems="center"
                  gap={1}
                  mb={3}
                >
                  <LocationOnIcon
                    fontSize="small"
                  />
                  <Typography>
                    {invite.location}
                  </Typography>
                </Box>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  mb={3}
                >
                  "I noticed your interests align
                  perfectly with this event.
                  We'd love to have you join
                  our community gathering."
                </Typography>

                <Stack
                  direction="row"
                  spacing={2}
                >
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      borderRadius: 3,
                    }}
                  >
                    Accept
                  </Button>

                  <Button
                    fullWidth
                    variant="outlined"
                    color="error"
                    sx={{
                      borderRadius: 3,
                    }}
                  >
                    Decline
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default InvitationInbox;