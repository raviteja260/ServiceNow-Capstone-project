
import {Stack,Typography,Button,Card,CardContent,Grid,TextField,Box} from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";
import axios from "axios";

export default function Home() {
  const { isLogged } = useContext(AuthContext);
  const [incidents, setIncidents] = useState([]);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    impact: "",
    urgency: "",
    short_description: "",
    state: "",
  });
  const [editing, setEditing] = useState(null); 


  useEffect(() => {
    async function fetchData() {
      if (isLogged) {
        const incidentList = await axios.get( "http://localhost:3001/api/incidents",{
           withCredentials: true }
        );
        setIncidents(incidentList.data.result);
      }
    }

    fetchData();
  }, [isLogged]);


  async function handleDelete(incId) {
    await axios.delete(`http://localhost:3001/api/incidents/${incId}`, {
      withCredentials: true
    });
    setIncidents(incidents.filter((inc) => inc.sys_id !== incId));
  };

    const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
   };


  const handleEdit = (inc) => {
    console.log(inc);
    setFormData({
       impact: inc.impact?.value || inc.impact || "",
       urgency: inc.urgency?.value || inc.urgency || "",
       short_description: inc.short_description?.value || inc.short_description || "",
    });
    setEditing(inc.sys_id);
  };

   const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(`http://localhost:3001/api/incidents/${editing}`,formData,{
           withCredentials: true }
        );
        alert("Incident updated successfully!");
      } else {
        await axios.post("http://localhost:3001/api/incidents", formData, {
          withCredentials: true,
        });
        alert("Incident inserted successfully!");
      }
      const res = await axios.get("http://localhost:3001/api/incidents", {
        withCredentials: true,
      });
      setIncidents(res.data.result || []);

      setFormData({ impact: "", urgency: "", short_description: "", state: "" });
      setEditing(null);
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save incident.");
    }
  };
  return (
    <>
      {isLogged && incidents ? (
        <>
          <Stack spacing={3}>
            <Typography variant="h5">Incident Records:</Typography>

            <Box sx={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", mt: 2 }}>
              <TextField label="Search incidents..." variant="outlined" size="small" value={search} onChange={(e) => setSearch(e.target.value)} sx={{ width: "350px", borderRadius: 1, boxShadow: 2,"& .MuiInputBase-input":{ color:"text.primary"},"& .MuiInputLabel-root":{ color:"text.secondary"},"& .MuiOutlinedInput-root": { borderRadius: 2, }, }}/> 
            </Box>

            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mt: 5 }}>
              <Card sx={{ width: "90%", maxWidth: 1200, p: 3, boxShadow: 3, borderRadius: 2 }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 3, textAlign: "center", fontWeight: "bold" }}>
                     {editing ? "Update Incident" : "Create New Incident"}
                  </Typography>

                  <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} md={3}>
                       <TextField select fullWidth label="Impact" name="impact" value={formData.impact} onChange={handleChange} size="small" SelectProps={{ native: true }}>
                         <option value=""></option>
                         <option value="1">1 - High</option>
                         <option value="2">2 - Medium</option>
                         <option value="3">3 - Low</option>
                       </TextField>
                      </Grid>
                      <Grid item xs={12} md={3}>
                        <TextField select fullWidth label="Urgency" name="urgency" value={formData.urgency} onChange={handleChange} size="small" SelectProps={{ native: true }}>
                          <option value=""></option>
                          <option value="1">1 - High</option>
                          <option value="2">2 - Medium</option>
                          <option value="3">3 - Low</option>
                        </TextField>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <TextField fullWidth label="Short Description" name="short_description" value={formData.short_description} onChange={handleChange} size="small" />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Button fullWidth type="submit" variant="contained" color="primary" sx={{ py: 1 }} onClick={handleSubmit} >
                           {editing ? "Update" : "Insert"}
                        </Button>
                      </Grid>
                  </Grid>
                </CardContent>
             </Card>
            </Box>



         




            <Grid container spacing={5} justifyContent={"space-around"}>
              
              {incidents.filter((i) => {
                const text = search.toLowerCase();
                const number = (i.number?.display_value || i.number || "").toLowerCase();
                const shortDesc = (i.short_description?.display_value || i.short_description || "").toLowerCase();
                const state = (i.state?.display_value || i.state || "").toLowerCase();
                const priority = (i.priority?.display_value || i.priority || "").toLowerCase();
                const impact = (i.impact?.display_value || i.impact || "").toLowerCase();
                const urgency = (i.urgency?.display_value || i.urgency || "").toLowerCase();
                    return (
                      number.includes(text) ||
                      shortDesc.includes(text) ||
                      state.includes(text) ||
                      priority.includes(text) ||
                      impact.includes(text) ||
                      urgency.includes(text)
                    );
              }).map((inc, index) => {

                return (
                  <Grid key={inc.sys_id?.value || inc.sys_id} sx={{ mb: 3 }}>
                    <Card sx={{ width: 300, height: 200 }}>
                      <CardContent>
                        <Typography variant="h6">
                           Incident #: {inc.number?.display_value || inc.number}
                        </Typography>
                        <Typography variant="body2">
                          Short Description: {inc.short_description?.display_value || inc.short_description}
                        </Typography>
                        <Typography variant="body2">
                          State: {inc.state?.display_value || inc.state}
                        </Typography>
                        <Typography variant="body2">
                          Priority: {inc.priority?.display_value || inc.priority}
                        </Typography>
                        <Button sx={{ mt: 1 }} variant="contained" color="success" onClick={() => handleEdit(inc)}>
                          Edit
                        </Button>
                        <Button sx={{ mt: 1, mx: 1 }} variant="contained" color="error" onClick={() => handleDelete(inc.sys_id)}>
                          Delete
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                );
              })}
            </Grid>
          </Stack>
        </>
      ) : (

        <Box sx={{height: "80vh",display: "flex",justifyContent: "center", alignItems: "center",}}>
          <Card sx={{padding: 4, borderRadius: 3, boxShadow: 4, minWidth: 300, textAlign: "center", }}>
            <Typography variant="h5" sx={{ fontWeight: "bold", color: "#1976d2"  }} >
              Please log in
            </Typography>
          </Card>
        </Box>
        
      )}
    </>
  );
}

































