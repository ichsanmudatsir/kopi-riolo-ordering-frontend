import React from "react";

const HomeContainer = () => {
  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full"
      id="home"
    >

      <p className="text-[1rem] lg:text-[1.5rem] font-bold tracking-wide text-headingColor">
        Selamat Datang Di
        <span className="text-orange-800 text-[1rem] lg:text-[2rem] pl-1">
          Kopiriolo
        </span>
      </p>

    </section>
  );
};

export default HomeContainer;
