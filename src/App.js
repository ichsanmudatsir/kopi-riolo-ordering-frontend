import React from "react";
import { AnimatePresence } from "framer-motion";
import { Route, Routes } from "react-router-dom";
import { Header, LoadingScreen, MainContainer } from "./components";
import Expired from "./components/Expired";
import InvoicePage from "./components/invoicePage";

const App = () => {
  return (
    <AnimatePresence exitBeforeEnter>
      <div className="w-screen h-auto flex flex-col bg-primary">
        <Header />

        <main className="mt-14 md:mt-20 px-4 md:px-16 py-4 w-full">
          <Routes>
            <Route path="/auth/:id" element={<LoadingScreen />} />
            <Route path="/" element={<MainContainer />} />
            <Route path="/expired" element={<Expired />} />
            <Route path="/invoice" element={<InvoicePage />} />
          </Routes>
        </main>
      </div>
    </AnimatePresence>
  );
};

export default App;
