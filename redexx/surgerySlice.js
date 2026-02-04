import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  hero: {
    image:
      "https://i.pinimg.com/1200x/d6/2f/4b/d62f4b037c58aaef795b463b6c05afab.jpg",
    title: "Advanced Pet Surgery Care",
    description: "Safe & modern surgical treatment for your beloved pets",
  },

  dogSurgeryImages: [
    {
      id: 1,
      name: "ACL Surgery",
      image: "https://i.pinimg.com/1200x/df/aa/d6/dfaad666aeb50fbd41256ee9ec3297fa.jpg",
      details:
        "Repairs torn knee ligaments, reduces pain, and helps dogs walk comfortably again.",
    },
    {
      id: 2,
      name: "Hip Surgery",
      image: "https://i.pinimg.com/1200x/06/50/c1/0650c11a1a2b5a67c73b1c6f76fdec34.jpg",
      details:
        "Treats hip dysplasia and joint issues, improving mobility and quality of life.",
    },
    {
      id: 3,
      name: "Fracture Fixation",
      image: "https://i.pinimg.com/736x/68/41/22/684122431d46a571f2315401398bc0e3.jpg",
      details:
        "Uses plates or pins to heal broken bones caused by accidents or falls.",
    },
    {
      id: 4,
      name: "Tumor Removal",
      image: "https://i.pinimg.com/1200x/d1/b1/35/d1b135674645f638652bcedadaed7097.jpg",
      details:
        "Safely removes cancerous or non-cancerous growths to improve health.",
    },
    {
      id: 5,
      name: "Spinal Surgery",
      image: "https://i.pinimg.com/1200x/e8/c7/73/e8c7737e7e2add1f13341874e73e2bf6.jpg",
      details:
        "Treats slipped discs and nerve compression to restore movement.",
    },
  ],

  catSurgeryImages: [
    {
      id: 1,
      name: "Spay Surgery",
      image: "https://i.pinimg.com/736x/43/85/75/438575267b8883479fd4d61e027b86b8.jpg",
      details:
        "Prevents unwanted pregnancy and reduces cancer risks in cats.",
    },
    {
      id: 2,
      name: "Dental Surgery",
      image: "https://i.pinimg.com/1200x/28/f6/60/28f66088aa49bd939a4bddcf277352d8.jpg",
      details:
        "Treats infected teeth and gum disease, improving oral health.",
    },
    {
      id: 3,
      name: "Bone Surgery",
      image: "https://i.pinimg.com/736x/8c/08/10/8c0810e1e931f9e87a769eda85f59bdd.jpg",
      details:
        "Repairs fractures and skeletal injuries for proper healing.",
    },
    {
      id: 4,
      name: "Eye Surgery",
      image: "https://i.pinimg.com/736x/7a/31/df/7a31df504cb33cda062aab7bf6c3fdd6.jpg",
      details:
        "Treats eye infections and injuries to preserve vision.",
    },
    {
      id: 5,
      name: "Tumor Removal",
      image: "https://i.pinimg.com/1200x/fb/45/5d/fb455d057e00d7c963eeb7e9f8517a24.jpg",
      details:
        "Removes abnormal growths and improves long-term health.",
    },
  ],

doctors: [
  {
    id: 1,
    name: "Dr. Arun",
    surgery: "Orthopedic Surgeon",
    image: "https://i.pinimg.com/736x/66/81/49/6681493bb5e288a3ae1f77085c846be3.jpg",
  },
  {
    id: 2,
    name: "Dr. Meena",
    surgery: "Dental Surgeon",
    image: "https://i.pinimg.com/736x/3d/ec/2e/3dec2e0cc9c4a8c722931d60d45fdde6.jpg",
  },
  {
    id: 3,
    name: "Dr. Ravi",
    surgery: "Neurology Specialist",
    image: "https://i.pinimg.com/736x/d8/d7/26/d8d726c7b7e1a81d775e6d3efa8405d7.jpg",
  },
  {
    id: 4,
    name: "Dr. Anu",
    surgery: "Soft Tissue Surgeon",
    image: "https://i.pinimg.com/736x/e4/8f/a7/e48fa71785b51a7b03e18002aa843e66.jpg",
  },
  {
    id: 5,
    name: "Dr. Karthik",
    surgery: "General Surgeon",
    image: "https://i.pinimg.com/736x/8b/e0/f2/8be0f209bc6f23aacffb27aa3c2b2e2d.jpg",
  },
],

};

const surgerySlice = createSlice({
  name: "surgery",
  initialState,
  reducers: {},
});

export const selectSurgeryData = (state) => state.surgery;
export default surgerySlice.reducer;
