import { createSlice } from "@reduxjs/toolkit";


const initialState = {
timeline: [
{ label: "2 Weeks", image: "https://i.pinimg.com/1200x/bb/9d/10/bb9d108c87365582fff1640cb0fa3c4b.jpg", top: "60px", left: "40px" },
{ label: "6 Weeks", image: "https://i.pinimg.com/1200x/bf/bb/ef/bfbbeffd948ca1ab1b82573ca554fd9e.jpg", top: "260px", left: "40px" },
{ label: "12 Weeks", image: " https://i.pinimg.com/1200x/b1/19/8b/b1198b04ca9e76f656f5509f05417d6b.jpg", top: "460px", left: "40px" },
{ label: "16 Weeks", image: "https://i.pinimg.com/736x/91/38/ac/9138ac17e1a84662878db6ca6957b33c.jpg", top: "520px", left: "900px" },
{ label: "1 Year", image: "https://i.pinimg.com/736x/b5/43/7b/b5437b53956ee1515e57eeffed2b743c.jpg", top: "860px", left: "820px" }
] 
}; 


const dewormingSlice = createSlice({
name: "deworming",
initialState,
reducers: {}
});


export default dewormingSlice.reducer;