import {
  Avatar,
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Button,
  Chip,
  Stack,
  Divider,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import EventIcon from "@mui/icons-material/Event";
import GroupsIcon from "@mui/icons-material/Groups";
import StarIcon from "@mui/icons-material/Star";

function Profile() {
  return (
    <Box>
      {/* Header */}
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={1}
      >
        My Profile
      </Typography>

      <Typography
        color="text.secondary"
        mb={4}
      >
        Manage your host profile and community presence.
      </Typography>

      {/* Profile Card */}
      <Card
        sx={{
          borderRadius: 4,
          overflow: "hidden",
          mb: 4,
        }}
      >
        {/* Cover */}
        <Box
          sx={{
            height: 180,
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)",
          }}
        />

        <CardContent>
          <Box
            display="flex"
            flexWrap="wrap"
            alignItems="center"
            gap={3}
            mt={-10}
          >
            <Avatar
              sx={{
                width: 120,
                height: 120,
                border: "4px solid white",
                fontSize: 40,
                bgcolor: "primary.main",
              }}
            >
              S
            </Avatar>

            <Box flex={1}>
              <Typography
                variant="h5"
                fontWeight="bold"
              >
                Sajan Kumar
              </Typography>

              <Typography
                color="text.secondary"
                mb={1}
              >
                Full Stack Developer • Event Host
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                flexWrap="wrap"
              >
                <Chip
                  label="Top Host"
                  color="success"
                />

                <Chip
                  label="92% Match Rate"
                  color="primary"
                />

                <Chip
                  label="Community Builder"
                  color="secondary"
                />
              </Stack>
            </Box>

            <Button
              variant="contained"
              startIcon={<EditIcon />}
              sx={{
                borderRadius: 3,
              }}
            >
              Edit Profile
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Stats */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={3}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#2563eb,#60a5fa)",
              color: "white",
            }}
          >
            <CardContent>
              <Typography>
                Events Hosted
              </Typography>

              <Typography variant="h3">
                24
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#10b981,#34d399)",
              color: "white",
            }}
          >
            <CardContent>
              <Typography>
                Participants
              </Typography>

              <Typography variant="h3">
                487
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#7c3aed,#a78bfa)",
              color: "white",
            }}
          >
            <CardContent>
              <Typography>
                Invitations Sent
              </Typography>

              <Typography variant="h3">
                152
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#f59e0b,#fbbf24)",
              color: "white",
            }}
          >
            <CardContent>
              <Typography>
                Acceptance Rate
              </Typography>

              <Typography variant="h3">
                87%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Details */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography
                variant="h6"
                fontWeight="bold"
                mb={2}
              >
                Personal Information
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Typography mb={1}>
                <strong>Email:</strong>{" "}
                sajan@example.com
              </Typography>

              <Typography mb={1}>
                <strong>Role:</strong>{" "}
                Event Host
              </Typography>

              <Typography mb={1}>
                <strong>Location:</strong>{" "}
                Gurgaon, India
              </Typography>

              <Typography>
                <strong>Member Since:</strong>{" "}
                January 2026
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography
                variant="h6"
                fontWeight="bold"
                mb={2}
              >
                Community Achievements
              </Typography>

              <Divider sx={{ mb: 2 }} />

              <Stack spacing={2}>
                <Box
                  display="flex"
                  alignItems="center"
                  gap={2}
                >
                  <EventIcon color="primary" />
                  <Typography>
                    Hosted 24 successful events
                  </Typography>
                </Box>

                <Box
                  display="flex"
                  alignItems="center"
                  gap={2}
                >
                  <GroupsIcon color="success" />
                  <Typography>
                    Connected 487 community members
                  </Typography>
                </Box>

                <Box
                  display="flex"
                  alignItems="center"
                  gap={2}
                >
                  <StarIcon color="warning" />
                  <Typography>
                    4.9/5 Host Rating
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Profile;