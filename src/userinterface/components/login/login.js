import { CheckBox, Close } from '@mui/icons-material'
import { Button, Checkbox, Dialog, DialogActions, DialogContentText, TextField } from '@mui/material'
import React, { useState } from 'react'
import {generateOtp} from '../../../backendservices/FetchNodeServices'
import { postData } from '../../../backendservices/FetchNodeServices'

export default function Login({open,setOpenDialog,openOtp,setOpenOtp,otpValue,setOtpValue,mobileNo,setMobileNo}) {
    const [mobileno,setMobileno]=useState('')
    console.log('setOtpValue in Login component:', setOtpValue);

    
    const handleClick=async()=>{
        setOpenDialog(false)
        setMobileNo(mobileno);
        var otp=generateOtp()
        setOtpValue(otp)
        alert(otp)
        // var res=await postData('smsapi/sendotp',{mobileno,otp})
        setOpenOtp(true)
       
    }
    return (
        <div style={{ maxWidth: 400, width: "100%" }}>
            <Dialog open={open} >
                <DialogContentText>
                    <div style={{ width: "600px", background: "#191919", padding: "50px 70px", boxSizing: "border-box", color: "white", display: "flex", flexDirection: "column", gap: 20,position:'relative' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '10px' ,position:"absolute",top:0,right:0}}>
                            <Close sx={{ color: 'white', cursor: 'pointer' }} onClick={()=>setOpenDialog(false)}/>
                        </div>
                        <div style={{ display: "flex", gap: 40, border: "1px solid gray", padding: "15px", justifyContent: "center", alignItems: "center", color: "white" }}>
                            <span>Login</span>
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                                <span style={{ borderLeft: "1px solid gray", height: 5 }}></span>
                                <span style={{ border: "1px solid gray", fontSize: 12, padding: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>OR</span>
                                <span style={{ borderLeft: "1px solid gray", height: 5 }}></span>
                            </div>
                            <span>Create Account</span>
                        </div>
                        <div style={{ alignSelf: 'center' }}>
                            Please enter your Email ID or Phone number
                        </div>
                        <div>
                            <TextField
                                fullWidth
                                onChange={(e)=>setMobileno(e.target.value)}
                                sx={{
                                    '& .MuiInputBase-input': {
                                        color: 'white',
                                        border: "2px solid white"
                                    },
                                    '& .MuiOutlinedInput-root': {
                                        '& fieldset': {
                                            border: 'none'
                                        },
                                        '&:hover fieldset': {
                                            border: 'none'
                                        }
                                    }
                                }}
                                placeholder='Enter your Email ID or Phone number'
                            />
                        </div>
                        <div style={{ alignSelf: 'center', display: "flex", gap: 7, alignItems: 'center' }}>
                            <Checkbox sx={{padding:0, color: '#12DAA8', '&.Mui-checked': { color: '#12DAA8' } }} defaultChecked={false} />
                            <span>Keep me signed in</span>
                        </div>
                        <div style={{ alignSelf: 'center', marginTop: 10 }}>
                            By continuing you agree to our
                            <span style={{ color: "#12C270", textDecoration: "underline" }}> Terms of Use </span>&
                            <span style={{ color: "#12C270", textDecoration: "underline" }}> Privacy Policy</span>
                        </div>
                        <div>
                            <Button onClick={handleClick} fullWidth sx={{ background: "#12DAA8", color: "black", fontSize: 12, fontWeight: 700 }}>
                                continue
                            </Button>
                        </div>
                    </div>
                </DialogContentText>
            </Dialog>
        </div>
    )
}
