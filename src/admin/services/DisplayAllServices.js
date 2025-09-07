import { Grid2,FormControl,Select, MenuItem, InputLabel, TextField, Button, FormHelperText} from "@mui/material"
import MaterialTable from "@material-table/core"
import { useState,useEffect } from "react"
import { getData, serverURL } from "../../backendservices/FetchNodeServices"
import Swal from "sweetalert2"
import { postData } from "../../backendservices/FetchNodeServices";
import { useStyles } from "./DisplayAllServicesCss"
import { Dialog , DialogTitle, DialogContent , DialogActions } from "@mui/material";
import { useNavigate } from "react-router-dom"

export default function DisplayAllServices(){

  const classes=useStyles()
  const navigate = useNavigate()
  const [btnStatus, setBtnStatus] = useState(true)
  const [serviceid, setServiceId] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [serviceStatus, setServiceStatus] = useState("");
  const [image, setImage] = useState({ filename: "/repair.png", bytes: "" });
  const [error,setError] = useState({})

  const[listservices,setListServices]=useState([])

  const [ open , setopen ] = useState(false);
  const [dialogState , setDailogstate] = useState('');
  const [oldPicture , setOldPicture] = useState('');
  

  const handleOpenDailog = (rowData,state) =>{
     
    setDailogstate(state);
    setServiceId(rowData.serviceid);
    setServiceType(rowData.servicetype);
    setServiceName(rowData.servicename);
    setServiceStatus(rowData.servicestatus);
    setImage({ filename: `${serverURL}/images/${rowData.icon}`, bytes: "" })
    setOldPicture(rowData.icon);
    setopen(true);
  }

  const handleErrorMessage=(label,errorMesseage)=>
    {
      setError((prev)=>({...prev,[label]:errorMesseage}))
    }

    const handleCloseDailog = () =>{
      setopen(false);
    }
  
    const handleImageChange = (e) => {
      setImage({filename: URL.createObjectURL(e.target.files[0]),bytes: e.target.files[0],});
      setBtnStatus(false)
    };
  
    const handleCancelImageChange =()=>{
      
     setImage({filename:`${serverURL}/images/${oldPicture}`, byte:''})
      setBtnStatus(false)
    }
  

    const handleClick=async() => {
      var err=false
      if(serviceName.length==0){
        err=true
        handleErrorMessage('serviceName',"Pls Input Service Name")
      }
  
      if(serviceType.length==0){
        err=true
        handleErrorMessage('serviceType',"Pls Select Service Type")
      }
  
      if(serviceStatus.length==0){
        err=true
        handleErrorMessage('serviceStatus',"Pls Select Service Status")
      }
  
      if(err==false)
      {
      var body = 
      {"servicetype": serviceType,
      "servicename": serviceName,
      "servicestatus": serviceStatus,
      "serviceid":serviceid  
      };


      var result = await postData('services/edit_services', body);
    
      if(result.status){
      Swal.fire({
      icon: "success",
      title: "services Register",
      text: result.message,
      toast:true
  
  });

    fetchAllServices()
  }
  
  else{
    Swal.fire({
      icon: "error",
      title: "services Register",
      text: result.message,
      toast:true,
    });
  }
      }
    }; 

  const handleImageSave = async()=>{
       var formData = new FormData();
        formData.append("serviceid", serviceid);
        formData.append("icon", image.bytes);
        var result = await postData('services/update_icon', formData);
       if(result.status){
        Swal.fire({
      icon: "success",
      title: "services Register",
      text: result.message,
      toast:true
    
    });
    fetchAllServices()
  }

    
    
    else{
      Swal.fire({
        icon: "error",
        title: "services Register",
        text: result.message,
        toast:true,
      });
    }
  }  
    
  const pictureForm=()=>{
    return(
     <div className={classes.root}>
          <div className={classes.box}>
            <div className={classes.title}>
              <div>
                <img src="/logo.png" className={classes.logo_style} />
              </div>
              <div className={classes.title_style}>Update Icon</div>
              
            </div>
    
            <div style={{ margin: 8 }}>
              <Grid2 container spacing={2}>
                
    
                <Grid2 size={6}>
                  <img src={image.filename} className={classes.image_style} />
                </Grid2>
    
                <Grid2 size={6}>
                  <div style={{ display: "flex", alignItem: "center", justifyContent: "center", height: 30, marginTop: "15px",flexDirection:"column"}}>
                    <Button fullWidth component="label" variant="outlined">
                      Upload
                      <input onFocus={()=>handleErrorMessage(image,'')} onClick={handleImageChange} type="file" accept="images/*" hidden multiple />
                    </Button>
                    <div className={classes.helperTextStyle}>{error.image}</div>
                  </div>
                </Grid2>
    
                
    
                <Grid2 size={6} className={classes.center}>
                  <Button disabled={btnStatus} className={classes.button_style} variant="contained" onClick={handleImageSave}>
                    Save
                  </Button>
                </Grid2>
    
                <Grid2 size={6} className={classes.center}>
                  <Button disabled={btnStatus} onClick={handleCancelImageChange}  className={classes.button_style} variant="contained">
                    Cancel
                  </Button>
                </Grid2>
              </Grid2>
            </div>
          </div>
        </div>
        )
  }  




  const deleteUsingIcon=(rowData)=>{
    Swal.fire({
      title: "Are You Sure To Delete Selected Service?",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        handleDelete(rowData.serviceid);
      }
    });
  }
  

  const handleDelete = async(serviceid) => {
    var body = { "serviceid": serviceid };
    var result = await postData('services/delete_services', body);
  
    if(result.status){
      Swal.fire({
        icon: "success",
        title: "Service Deleted",
        text: result.message,
        toast: true
      });
      fetchAllServices()
    }
    else {
      Swal.fire({
        icon: "error",
        title: "Delete Service Failed",
        text: result.message,
        toast: true
      });
    }
  }
   

  const serviceForm = () =>{
    return (
       <div className={classes.root}>
            <div className={classes.box}>
              <div className={classes.title}>
                <div>
                  <img src="/logo.png" className={classes.logo_style} />
                </div>
                <div className={classes.title_style}>Edit Services</div>
               
              </div>
      
              <div style={{ margin: 8 }}>
                <Grid2 container spacing={2}>
                  <Grid2 size={6}>
                    <FormControl fullWidth error={error.serviceType} onFocus={()=>handleErrorMessage('serviceType',null)}>
                      <InputLabel>Service Type</InputLabel>
                      <Select onChange={(e) => setServiceType(e.target.value)} value={serviceType} label="Service Type">
                        <MenuItem value="Buy">Buy</MenuItem>
                        <MenuItem value="Sell">Sell</MenuItem>
                      </Select>
                      <FormHelperText>{error.serviceType}</FormHelperText>
                    </FormControl>
                  </Grid2>
      
                  <Grid2 size={6}>
                    <TextField value={serviceName} error={error.serviceName} helperText={error.serviceName} onFocus={()=>handleErrorMessage('serviceName',null)} onChange={(e) => setServiceName(e.target.value)} fullWidth label="Service Name"/>
                  </Grid2>
      
                  <Grid2 size={12}>
                    <FormControl fullWidth error={error.serviceStatus} onFocus={()=>handleErrorMessage('serviceStatus',null)}>
                      <InputLabel>Service Status</InputLabel>
                      <Select onChange={(e) => setServiceStatus(e.target.value)} value={serviceStatus} label="Service Status" >
                        <MenuItem value="Continue">Continue</MenuItem>
                        <MenuItem value="Discontinue">Discontinue</MenuItem>
                      </Select>
                      <FormHelperText>{error.serviceStatus}</FormHelperText>
                    </FormControl>
                  </Grid2>
      
                  <Grid2 size={6} className={classes.center}>
                    <Button className={classes.button_style} variant="contained" onClick={handleClick}>
                      Update
                    </Button>
                  </Grid2>
      
                  <Grid2 size={6} className={classes.center}>
                    <Button onClick={handleDelete} className={classes.button_style} variant="contained">
                      Delete
                    </Button>
                  </Grid2>
                </Grid2>
              </div>
            </div>
          </div>
        
    )
  }

  const openDailog=()=>{

    return <Dialog open={open}>
      <DialogContent>
        {dialogState=='data'?serviceForm():pictureForm()}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCloseDailog}>Close</Button>
      </DialogActions>
    </Dialog>

  }

  const fetchAllServices=async()=>{
    var response= await getData('services/fetch_services')
    if(response.status)
    {
      setListServices(response.data)
    }

    else{
      Swal.fire({
          icon: "error",
          title: "services Register",
          text: response.message,
          toast:true,
        });
    }  
    
  }

  useEffect(function(){
  
    fetchAllServices()
  },[])


    function displayAll() {
        return (
          <MaterialTable
           title="List Of Services"
            columns={[
              { title: 'ID', field: 'serviceid' },
              { title: 'Type', field: 'servicetype' },
              { title: 'Name', field: 'servicename'},
              { title: 'Status', field: 'servicestatus'},
              { title: 'Icon', render: (rowData)=><div style={{cursor:'pointer'}} onClick={()=>{handleOpenDailog(rowData,'image')}}><img src={`${serverURL}/images/${rowData.icon}`} style={{width:40,height:40,borderRadius:8}}/></div>},
              
            ]}
            data={listservices}        
            actions={[
              {
                icon: 'edit',
                tooltip: 'Edit Services',
                onClick: (event, rowData) => handleOpenDailog(rowData,'data')
              },

              {
                icon: 'delete',
                tooltip: 'Delete Services',
                onClick: (event, rowData) => deleteUsingIcon(rowData)
              },

              {
                icon: 'add',
                tooltip: 'Add Services',
                isFreeAction: true,
                onClick: (event) => navigate('/Dashboard/servicesinterface')
              }

            ]}
          />
        )
      }

      return(<div className={classes.root}>
        <div className={classes.box}>
        {displayAll()}
        {openDailog()}
        </div>
      </div>)

}