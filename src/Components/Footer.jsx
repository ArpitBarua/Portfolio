import React from "react";

function Footer(){
return(
    <footer className="text-center text-gary-400 p-6 bg-black border-t border-gray-800">
        @copy; {new Date().getFullYear()} Arpit Barua. All rights reserved.
    </footer>
);

}

export default Footer;