import React, { useEffect, useState } from 'react'
import axios from "axios";
const Dashboard = () => {

  const[notes,setNotes]=useState([]);
  const[error,setError]=useState("");
  const[note,setNote]=useState("");
  const[editingNoteId,setEditingNoteId]=useState(null);
  const fetchNotes=async()=>{
    try {
      const response=await axios.get("http://localhost:5000/api/notes",{withCredentials:true});
      setNotes(response.data);
      
    } catch (error) {
      setError("Failed to fetch notes"+error);
      
    }
  }
  useEffect(()=>{
    fetchNotes();
  },[]);
  const handleCreateOrUpdateNote=async()=>{
    try {
      if(editingNoteId){
//Update
await axios.put(`http://localhost:5000/api/notes/${editingNoteId}`,{note},{withCredentials:true});
setEditingNoteId(null);

      }else{
//Insert
await axios.post("http://localhost:5000/api/notes",{note},{withCredentials:true});

      }
      setNote("");
      fetchNotes();
      
    } catch (error) {
      setError("Failed to save note"+error);
    }
  }
  const handleEditNote=(note)=>{
    setNote(note.note);
    setEditingNoteId(note.note_id);

  };
  const handleDeleteNote = async (id) => {
  try {
    if (window.confirm("Are you sure to delete?")) {
      await axios.delete(`http://localhost:5000/api/notes/${id}`, { withCredentials: true });
      fetchNotes();
    }
  } catch (error) {
    setError("Failed to delete note: " + error);
  }
};

  return (
    <div className='dashboard-container'>
      <h2 className='dashboard-title'>My Notes</h2>
      {error &&  <p className='error'>{error}</p>}
      <div className='note-input-container'>
        <textarea
  className="note-textarea"
  rows="4"
  value={note}
  onChange={(e) => setNote(e.target.value)}
></textarea>

        <button className='form-button btn' onClick={handleCreateOrUpdateNote}>
          {editingNoteId?"Update Note":"Create Note"}
        </button>
      </div>
      <div className='note-grid'>
        {notes.length>0 && notes.map((note)=>(
          <div className='note-card' key={note.id}>
          <p className='note-text'>{note.note}</p>
          <p className='note-date'>{note.date}</p>
          <div className='note-actions'>
            <button className='edit-button ' onClick={()=>handleEditNote(note)}>Edit</button>
            <button className='delete-button' onClick={()=>handleDeleteNote(note.note_id)}>Delete</button>

          </div>
        </div>
        ))}
      </div>
      
    </div>
  )
}

export default Dashboard
