import { useState } from "react";
import SurveyList from "./components/SurveyList";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { fetchSurveys } from "./api/survey";

import "./App.css";

const queryClient = new QueryClient();

function App() {
  const [count, setCount] = useState(0);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <QueryClientProvider client={queryClient}>
      <div className="card">
        <button
          onClick={() => {
            fetchSurveys().then(() => {
              console.log("Surveys fetched successfully");
            });
            return setCount((count) => count + 1);
          }}
        >
          count is {count}
        </button>
      </div>
      <SurveyList />
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      </QueryClientProvider>
    </LocalizationProvider>
  );
}

export default App;
