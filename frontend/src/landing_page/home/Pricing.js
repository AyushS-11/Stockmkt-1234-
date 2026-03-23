// import React from "react";

// function Pricing() {
//   return (
//     <div className="container">
//       <div className="row">
//         <div className="col-4">
//           <h1 className="mb-3 fs-2">Unbeatable pricing</h1>
//           <p>
//             We pioneered the concept of discount broking and price transparency
//             in India. Flat fees and no hidden charges.
//           </p>
//           <a href="" style={{ textDecoration: "none" }}>
//             See Pricing{" "}
//             <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
//           </a>
//         </div>
//         <div className="col-2"></div>
//         <div className="col-6  mb-5">
//           <div className="row text-center">
//             <div className="col p-3 border">
//               <h1 className="mb-3">₹0</h1>
//               <p>
//                 Free equity delivery and
//                 <br />
//                 direct mutual funds
//               </p>
//             </div>
//             <div className="col p-3 border">
//               <h1 className="mb-3">₹20</h1>
//               <p>Intraday and F&O</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Pricing;
import React from "react";
import { Link } from "react-router-dom";

function Pricing() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">

        {/* Left Side */}
        <div className="col-12 col-md-4">
          <h1 className="mb-3 fs-2">Unbeatable pricing</h1>

          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>

          <Link to="/pricing" style={{ textDecoration: "none" }}>
            See Pricing{" "}
            <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>

        <div className="col-md-2"></div>

        {/* Right Side Pricing Boxes */}
        <div className="col-12 col-md-6 mb-5">
          <div className="row text-center">

            <div className="col-12 col-md-6 p-3 border">
              <h1 className="mb-3">₹0</h1>
              <p>
                Free equity delivery <br />
                and direct mutual funds
              </p>
            </div>

            <div className="col-12 col-md-6 p-3 border">
              <h1 className="mb-3">₹20</h1>
              <p>Intraday and F&O</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;
