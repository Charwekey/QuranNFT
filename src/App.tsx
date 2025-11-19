import { Routes, Route, Navigate } from "react-router-dom";
import { Header } from "./components/Header";
import { Toaster } from "@/components/ui/sonner";

import { NftMint } from "./pages/NftMint";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/nft-mint" replace />} />
          <Route path="/nft-mint" element={<NftMint />} />
        </Routes>
      </main>
      <Toaster />
    </div>
  );
}

export default App;
