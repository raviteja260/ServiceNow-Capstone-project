
import {Stack,Typography,Button,Card,CardContent,Grid,TextField} from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";
import axios from "axios";

export default function Home() {
  const { isLogged } = useContext(AuthContext);
  const [incidents, setIncidents] = useState([]);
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

             <form onSubmit={handleSubmit}>
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="center">
                  <TextField label="Impact" name="impact" value={formData.impact} onChange={handleChange}  size="small" />
                  <TextField label="Urgency" name="urgency" value={formData.urgency} onChange={handleChange} size="small" />
                  <TextField label="Short Description" name="short_description" value={formData.short_description} onChange={handleChange} size="small" sx={{ width: 300 }} />
                  <Button type="submit" variant="contained" color="primary">
                       {editing ? "Update Incident" : "Insert Incident"}
                  </Button>
                </Stack>
             </form>



            <Grid container spacing={5} justifyContent={"space-around"}>
              {incidents.map((inc, index) => {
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
        <Typography>Please log in</Typography>
      )}
    </>
  );
}

































