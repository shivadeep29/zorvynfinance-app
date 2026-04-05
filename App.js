import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

function App() {
  return (
    <AppProvider>
      <Navbar />
      <Dashboard />
      <Transactions />
      <Insights />
    </AppProvider>
  );
}

export default App;