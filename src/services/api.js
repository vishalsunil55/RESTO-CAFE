import axios from "axios";

export const fetchMenuData = async () => {
  const response = await axios.get(
    "https://zartek-task.vercel.app/api/resto-cafe"
  );

 
  return response.data.data[0]; 
};
