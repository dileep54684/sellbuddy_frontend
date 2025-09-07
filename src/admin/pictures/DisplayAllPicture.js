import { Grid2, FormControl, Select, MenuItem, InputLabel, TextField, Button, FormHelperText } from "@mui/material"
import MaterialTable from "@material-table/core"
import { useState, useEffect } from "react"
import { getData, serverURL } from "../../backendservices/FetchNodeServices"
import Swal from "sweetalert2"
import { postData } from "../../backendservices/FetchNodeServices";
import  useStyles  from "./DisplayAllPictureCss"
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import { useNavigate } from "react-router-dom";



export default function DisplayAllPicture(){


    const navigate = useNavigate();
    const classes = useStyles();
    
    const [serviceid, setServiceId] = useState('')
    const [brandid, setBrandId] = useState('')
    const [productid, setProductId] = useState('')
    const [listpicture , setListPicture] = useState([])

      const fetchAllProducts = async () => {
        var response = await getData('productpicture/fetch_picture')
    
        if (response.status) {
          setListPicture(response.data)
        }
    
        else {
          Swal.fire({
            icon: "error",
            title: "services Register",
            text: response.message,
            toast: true,
          });
        }
      }
    
      useEffect(function () {
    
        fetchAllProducts()
      }, [])
    

     function displayAll() {
        return (
          <MaterialTable
            title="List Of Pictures"
            columns={[
              { title: 'ID', field: 'pictureid' },
              { title: 'Service ', render: (rowData) => <div>{rowData.servicetype} {rowData.servicename}</div> },
              { title: 'Brand ', render: (rowData) => <div> {rowData.brandname}</div> },
              { title: 'Product',  render: (rowData) => <div> {rowData.productname}</div> },
              { title: 'Product Detail',  render: (rowData) => <div> {rowData.imei}</div> },
              { title: 'Icon', render: (rowData) => <div style={{ cursor: 'pointer' }} ><img src={`${serverURL}/images/${rowData.picture}`} style={{ width: 40, height: 40, borderRadius: 8 }} /></div> },
    
            ]}
            data={listpicture}
            actions={[
              {
                icon: 'edit',
                tooltip: 'Edit Services',
                onClick: (event, rowData) => alert("hi")
              },
    
              {
                icon: 'delete',
                tooltip: 'Delete Services',
                onClick: (event, rowData) => alert("HI")
              },
    
              {
                icon: 'add',
                tooltip: 'Add Services',
                isFreeAction: true,
                onClick: (event) => navigate('/Dashboard/Productpicture')
              }
    
            ]}
          />
        )
      }
    
      return (<div className={classes.root}>
        <div className={classes.box}>
          {displayAll()}
        </div>
      </div>)


}


