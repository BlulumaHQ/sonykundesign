import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { startSimplified } from "@/lib/simplified";

createRoot(document.getElementById("root")!).render(<App />);
startSimplified();
