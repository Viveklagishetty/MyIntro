import React from "react";
import Header from "./Header";
import About from "./About";
import Education from "./Education";
import Skills from "./skills";
import Footer from "./Footer";


export default function App() {
    return(
        <div>
            <Header />
            <About />
            <Education />
            <Skills />
            <Footer />
        </div>
    )
}