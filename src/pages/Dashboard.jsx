import {
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";

function Dashboard() {
  return (
    <>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Welcome Back 👋
      </Typography>

      <Grid container spacing={3}>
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
                Total Events
              </Typography>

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
              <Typography>
                Invitations Sent
              </Typography>

              <Typography variant="h3">
                152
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
                Acceptance Rate
              </Typography>

              <Typography variant="h3">
                87%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box mt={5}>
        <Card
          sx={{
            borderRadius: 4,
            overflow: "hidden",
          }}
        >
          <CardContent>
            <Typography
              variant="h5"
              fontWeight="bold"
            >
              🏔 Weekend Hiking Adventure
            </Typography>

            <Typography mt={1}>
              Green Valley Trails
            </Typography>

            <Typography mt={1}>
              Available Spots: 8
            </Typography>

            <Button
              variant="contained"
              sx={{
                mt: 3,
                borderRadius: 3,
              }}
            >
              Invite Members
            </Button>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}

export default Dashboard;