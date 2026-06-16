import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Avatar,
  Stack,
  Chip,
} from "@mui/material";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import GroupsIcon from "@mui/icons-material/Groups";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import InsightsIcon from "@mui/icons-material/Insights";

function Analytics() {
  return (
    <Box>
      {/* Header */}
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={1}
      >
        Analytics Dashboard
      </Typography>

      <Typography
        color="text.secondary"
        mb={4}
      >
        Track invitation performance and community engagement.
      </Typography>

      {/* Top Stats */}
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
                Invitations Sent
              </Typography>
              <Typography variant="h3">
                120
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
                Accepted
              </Typography>
              <Typography variant="h3">
                85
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
                Pending
              </Typography>
              <Typography variant="h3">
                25
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card
            sx={{
              background:
                "linear-gradient(135deg,#ef4444,#f87171)",
              color: "white",
            }}
          >
            <CardContent>
              <Typography>
                Declined
              </Typography>
              <Typography variant="h3">
                10
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Performance Cards */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 4,
              height: "100%",
            }}
          >
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                mb={3}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                >
                  Invitation Success Rate
                </Typography>

                <TrendingUpIcon color="success" />
              </Stack>

              <Typography
                variant="h3"
                color="success.main"
                mb={2}
              >
                71%
              </Typography>

              <LinearProgress
                variant="determinate"
                value={71}
                sx={{
                  height: 12,
                  borderRadius: 10,
                }}
              />

              <Typography
                color="text.secondary"
                mt={2}
              >
                Higher than last month by 12%
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card
            sx={{
              borderRadius: 4,
              height: "100%",
            }}
          >
            <CardContent>
              <Stack
                direction="row"
                justifyContent="space-between"
                mb={3}
              >
                <Typography
                  variant="h6"
                  fontWeight="bold"
                >
                  Community Match Score
                </Typography>

                <InsightsIcon color="primary" />
              </Stack>

              <Typography
                variant="h3"
                color="primary.main"
                mb={2}
              >
                91%
              </Typography>

              <LinearProgress
                variant="determinate"
                value={91}
                color="primary"
                sx={{
                  height: 12,
                  borderRadius: 10,
                }}
              />

              <Typography
                color="text.secondary"
                mt={2}
              >
                Invitations are reaching highly
                relevant members.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Top Performing Event */}
      <Card
        sx={{
          mt: 4,
          borderRadius: 4,
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            fontWeight="bold"
            mb={3}
          >
            Top Performing Event
          </Typography>

          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
          >
            <Avatar
              sx={{
                bgcolor: "primary.main",
                width: 60,
                height: 60,
              }}
            >
              <EventAvailableIcon />
            </Avatar>

            <Box>
              <Typography
                variant="h6"
                fontWeight="bold"
              >
                Weekend Hiking Adventure
              </Typography>

              <Typography
                color="text.secondary"
              >
                Highest invitation acceptance rate
              </Typography>
            </Box>

            <Chip
              label="95% Accepted"
              color="success"
              sx={{
                ml: "auto",
              }}
            />
          </Stack>
        </CardContent>
      </Card>

      {/* Audience Insights */}
      <Card
        sx={{
          mt: 4,
          borderRadius: 4,
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            fontWeight="bold"
            mb={3}
          >
            Audience Insights
          </Typography>

          <Stack spacing={3}>
            <Box>
              <Stack
                direction="row"
                justifyContent="space-between"
              >
                <Typography>
                  Outdoor Activities
                </Typography>
                <Typography>
                  92%
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={92}
                color="success"
              />
            </Box>

            <Box>
              <Stack
                direction="row"
                justifyContent="space-between"
              >
                <Typography>
                  Networking Events
                </Typography>
                <Typography>
                  78%
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={78}
              />
            </Box>

            <Box>
              <Stack
                direction="row"
                justifyContent="space-between"
              >
                <Typography>
                  Community Meetups
                </Typography>
                <Typography>
                  85%
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={85}
                color="secondary"
              />
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

export default Analytics;