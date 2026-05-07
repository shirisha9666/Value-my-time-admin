import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ExpertComponet from "./pages/experts/expertsContext.jsx";
import CustomerComponent from "./pages/customers/customerContext.jsx";
import BookingComponent from "./pages/bookings/bookingContext.jsx";
import ChatComponent from "./Chat/ChatContext.jsx";
import DashboardComponent from "./pages/dashboard/dashbordContext.jsx";
import PayoutComponent from "./pages/Payouts/PayoutsContext.jsx";
import SupportComponent from "./pages/support/SupportContext.jsx";
import RefundComponet from "./pages/Refund/RefundContext.jsx";
import IndivusualChatComponent from "./pages/IndivusualChat/IndivusualChatContext.jsx";
import NotificationComponent from "./pages/Notifications/NotificationContext.jsx";
import CompleterdProfileComponent from "./pages/completeProfile/CompleteContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CompleterdProfileComponent>
    <NotificationComponent>
    <IndivusualChatComponent>
      <RefundComponet>
        <SupportComponent>
          <PayoutComponent>
            <DashboardComponent>
              <ChatComponent>
                <BookingComponent>
                  <CustomerComponent>
                    <ExpertComponet>
                      <App />
                    </ExpertComponet>
                  </CustomerComponent>
                </BookingComponent>
              </ChatComponent>
            </DashboardComponent>
          </PayoutComponent>
        </SupportComponent>
      </RefundComponet>
    </IndivusualChatComponent>
    </NotificationComponent>
    </CompleterdProfileComponent>
  </StrictMode>,
);
