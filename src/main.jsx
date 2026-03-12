import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ExpertComponet from "./pages/experts/expertsContext.jsx";
import CustomerComponent from "./pages/customers/customerContext.jsx";
import BookingComponent from "./pages/bookings/bookingContext.jsx";
import ChatComponent from "./Chat/ChatContext.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ChatComponent>
    <BookingComponent>
    <CustomerComponent>
    <ExpertComponet>
      <App />
    </ExpertComponet>
    </CustomerComponent>
    </BookingComponent>
    </ChatComponent>
  </StrictMode>,
);
