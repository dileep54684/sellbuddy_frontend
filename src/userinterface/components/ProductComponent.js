import { serverURL } from "../../backendservices/FetchNodeServices";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import Rating from "@mui/material/Rating";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useNavigate } from "react-router-dom";

export default function ProductComponent({ item }) {

  const theme = useTheme();
  const navigate = useNavigate();
  const md = useMediaQuery(theme.breakpoints.down('md'));
  const sm = useMediaQuery(theme.breakpoints.down('sm'));
  const large = useMediaQuery(theme.breakpoints.down('lg'));


  


  return (
    <div onClick={() => navigate(`/detail/${item.productdetailsid}/${item.productid}`)}
      style={{
        width: md ? '78%' : large ? '85%' : 240,
        height: sm ? 290 : md ? 300 : 360,
        background: "#121212",
        borderRadius: 6,
        padding: 16,
        cursor:'pointer',
        display: "flex",
        gap: large ? 50 : 0,
        justifyContent: "center",

      }}
    >
      <div
        style={{
          width: "20rem",
          overflow: "hidden",
          display: "block",
          margin: large ? "0.1rem auto 1.5rem" : "1rem auto 1.5rem",
          display: "flex",
          alignItems: "start",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", width: "100%" }}>
          <div
            style={{
              width: "90%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <img
              src={`${serverURL}/images/${item.picture}`}
              style={{
                objectFit: "contain",
                width: large ? '150px' : "180px",
                height: large ? '150px' : "180px",
                alignSelf: "center",
                ratings: 3.5,
                objectFit:'cover'
              }}
            />
          </div>
          <div style={{ marginLeft: "auto", width: md ? "15%" : "10%" }}>
            <FavoriteBorderOutlinedIcon style={{ color: "#fff" }} />
          </div>
        </div>

        <div
          style={{
            color: "#fff",
            minHeight: "37px",
            fontSize: md ? 16 : 18,
            fontWeight: 700,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
            lineHeight: "1.2em",
            height: "2.4em"
          }}
        >
          {item.productname} ({item.ramsize} RAM {item.romsize}  {item.colorname} )
        </div>

        <div
          style={{
            color: "#fff",
            minHeight: "37px",
            marginTop: 20,
            display: "flex",
            justifyContent: "left",
            width: "100%",
          }}
        >
          <span style={{ color: "#fff", fontSize: md ? 16 : 18, fontWeight: 700 }}>
            &#8377;{item.offerprice}{" "}
          </span>
          <span style={{ color: "grey", fontSize: md ? 14 : 16 }}>
            <s>&#8377;{item.price}</s>
          </span>
        </div>

        <div style={{ color: "#fff" }}>
          <Rating
            name="simple-controlled"
            value={item.ratings}
            style={{ color: "green" }}
          />
        </div>
      </div>
    </div>
  );

}



