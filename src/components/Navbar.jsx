import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Badge,
  Box,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

function Navbar() {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: "linear-gradient(90deg,#2563eb,#7c3aed)",
        backdropFilter: "blur(10px)",
      }}
    >
      <Toolbar>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            flexGrow: 1,
          }}
        >
          Kita
        </Typography>

        <Badge
          badgeContent={3}
          color="error"
          sx={{ mr: 3 }}
        >
          <NotificationsIcon />
        </Badge>

        <Box display="flex" alignItems="center" gap={2}>
          <Avatar>S</Avatar>

          <Typography>
            Sajan Kumar
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;