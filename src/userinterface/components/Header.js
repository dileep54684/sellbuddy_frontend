import AppBar from '@mui/material/AppBar';
import * as React from 'react';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Badge from '@mui/material/Badge';
import { IconButton } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import PersonIcon from '@mui/icons-material/Person';
import RoomIcon from '@mui/icons-material/Room';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import SearchBar from './SearchBar';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import Login from './login/login';
import OTPComponent from './login/OTPComponent';

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpenDialog] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [hoverState, setHoverState] = useState({
    profile: "initial",
    order: "initial",
    logout: "initial"
  });
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [screen, setScreen] = useState('header');
  const [openOtp, setOpenOtp] = useState(false)
  const [otpValue, setOtpValue] = useState('')
  const [mobileNo, setMobileNo] = useState('');

  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down('md'));

  // ✅ Sync with localStorage
  useEffect(() => {
    const userJson = localStorage.getItem("user");
    setUser(userJson ? JSON.parse(userJson) : null);

    const cartJson = localStorage.getItem("cart");
    setCartCount(cartJson ? Object.keys(JSON.parse(cartJson)).length : 0);
  }, []);

  const handleProfile = () => {
    setOpenProfile(!openProfile);
  };

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const handleLogin = () => {
   setOpenDialog(true);
  };

  return (
    <div>

       <Login open={open}  setOpenDialog={setOpenDialog} openOtp={openOtp} setOpenOtp={setOpenOtp} mobileNo={mobileNo} setMobileNo={setMobileNo} otpValue={otpValue} setOtpValue={setOtpValue} />
      <OTPComponent open={open} setOpenDialog={setOpenDialog} openOtp={openOtp} setOpenOtp={setOpenOtp} mobileNo={mobileNo} setMobileNo={setMobileNo} otpValue={otpValue} setOtpValue={setOtpValue} screen={screen} setScreen={setScreen} />

      {/* Profile dropdown */}
      {openProfile && (
        <div
          style={{
            position: "absolute",
            width: "120px",
            height: "22%",
            background: "#191919",
            color: "#fff",
            borderRadius: 10,
            zIndex: 10000,
            top: 70,
            right: "5%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-evenly",
            paddingLeft: 10,
            paddingRight: 10,
          }}
        >
          <div
            onMouseEnter={() => setHoverState({ ...hoverState, profile: "bold" })}
            onMouseLeave={() => setHoverState({ ...hoverState, profile: "initial" })}
            style={{
              borderBottom: "1px solid white",
              paddingBottom: 10,
              fontWeight: hoverState.profile,
              cursor: "pointer",
            }}
          >
            My Profile
          </div>
          <div
            onClick={()=>navigate('/OrderHistory')}
            onMouseEnter={() => setHoverState({ ...hoverState, order: "bold" })}
            onMouseLeave={() => setHoverState({ ...hoverState, order: "initial" })}
            style={{
              borderBottom: "1px solid white",
              paddingBottom: 10,
              fontWeight: hoverState.order,
              cursor: "pointer",
            }}
          >
            Order History
          </div>

          <div
            onMouseEnter={() => setHoverState({ ...hoverState, logout: "bold" })}
            onMouseLeave={() => setHoverState({ ...hoverState, logout: "initial" })}
            onClick={user ? handleLogout : handleLogin}
            style={{
              fontWeight: hoverState.logout,
              cursor: "pointer",
            }}
          >
            {user ? "Logout" : "Login"}
          </div>
        </div>
      )}

      {/* Main Header */}
      <Box style={{ overflowX: "hidden" }} sx={{ flexGrow: 1 }}>
        <AppBar position="static" style={{ background: "#000" }}>
          <Toolbar>
            <IconButton size="large" edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
              <MenuIcon style={{ color: "#fff" }} />
            </IconButton>

            <div
              onClick={() => navigate("/")}
              style={{
                cursor: "pointer",
                fontSize: matches ? "1.5rem" : "2rem",
                marginLeft: matches ? "-15px" : "",
                color: "#fff",
              }}
            >
              Sale
              <span
                style={{
                  fontSize: matches ? "1.5rem" : "2rem",
                  color: "#fff",
                  fontWeight: "bold",
                }}
              >
                Buddy
              </span>
            </div>

            {matches ? (
              <div></div>
            ) : (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  flexGrow: 1,
                  width: "70%",
                }}
              >
                <SearchBar />
              </div>
            )}

            <div
              style={{
                color: "#fff",
                marginRight: "-10px",
                width: matches ? "850px" : "400px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {!matches && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    fontSize: 12,
                    justifyContent: "center",
                    gap: 4,
                    alignItems: "center",
                  }}
                >
                  <RoomIcon />
                  <div>Gwalior, 474001</div>
                  <EditOutlinedIcon style={{ fontSize: 14 }} />
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-around",
                  alignItems: "center",
                  width: matches ? "80px" : "120px",
                  marginLeft: matches ? "auto" : "0",
                }}
              >
                <PersonIcon onClick={handleProfile} style={{ fontSize: 28, cursor: "pointer" }} />
                <Badge
                  invisible={cartCount === 0}
                  badgeContent={cartCount}
                  color="secondary"
                  sx={{
                    "& .MuiBadge-badge": {
                      backgroundColor: "#12DAA8",
                      color: "#000",
                    },
                  }}
                >
                  <ShoppingCartIcon
                    style={{ fontSize: 26, cursor: "pointer" }}
                    onClick={() => navigate("/Cart")}
                  />
                </Badge>
              </div>
            </div>
          </Toolbar>
        </AppBar>

        {matches && (
          <AppBar position="static" style={{ background: "#000", paddingBottom: 10 }}>
            <div
              style={{
                display: "flex",
                alignItems: "start",
                width: "130%",
                justifyContent: "start",
                paddingLeft: "4%",
              }}
            >
              <SearchBar />
            </div>
          </AppBar>
        )}
      </Box>
    </div>
  );
}
