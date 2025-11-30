// import React, { useState } from "react";
// import "../../styles/adminDashboard.css";


// const sidebarItems = [
//   "Home",
//   "Professors",
//   "Students",
//   "Courses",
//   "Staff",
//   "Fees",
//   "Settings",
// ];

// const ordersData = [
//   { title: "Full-Stack Web Development Bootcamp", quantity: 3, price: 550 },
//   { title: "Data Analyst", quantity: 2, price: 560 },
//   { title: "StartUp Entrepreneurship", quantity: 2, price: 700 },
//   { title: "Java Programming", quantity: 1, price: 766 },
//   { title: "Cyber Security", quantity: 2, price: 994 },
// ];

// const courseProgress = [
//   { name: "Data Analyst", percentage: 80 },
//   { name: "Full Stack", percentage: 72 },
//   { name: "Marketing", percentage: 65 },
// ];



// const HomeContent = () => {
//   return (
//     <>
//       <div className="cards-row">
//         <MetricCard
//           icon="fas fa-users"
//           title="TOTAL STUDENTS"
//           value="3280"
//           change="80% increase in 20 days"
//         />
//         <MetricCard
//           icon="fas fa-user-plus"
//           title="NEW STUDENTS"
//           value="245"
//           change="50% increase in 20 days"
//         />
//         <MetricCard
//           icon="fas fa-book-open"
//           title="TOTAL COURSES"
//           value="28"
//           change="76% increase in 20 days"
//         />
//       </div>

//       <div className="data-row">
//         <RecentOrders />
//         <Performance />
//       </div>

//       <BuyingCourses />
//     </>
//   );
// };

// const MetricCard = ({ icon, title, value, change }) => (
//   <div className="card metric-card">
//     <div className="card-info">
//       <div className="card-title">{title}</div>
//       <div className="card-value">{value}</div>
//       <div className="card-percentage">{change}</div>
//     </div>
//   </div>
// );

// const RecentOrders = () => (
//   <div className="recent-orders-table">
//     <div className="table-header">Recent Orders</div>
//     <table>
//       <thead>
//         <tr>
//           <th>Title</th>
//           <th>Qty</th>
//           <th>Price</th>
//         </tr>
//       </thead>
//       <tbody>
//         {ordersData.map((o, i) => (
//           <tr key={i}>
//             <td>{o.title}</td>
//             <td>{o.quantity}</td>
//             <td>${o.price}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   </div>
// );

// const Performance = () => (
//   <div className="overall-performance-card">
//     <div className="card-title">Overall Performance</div>
//     <div className="chart-wrapper">
//       <div className="chart-circle">
//         <div className="chart-inner-text">
//           <span className="rate">80%</span>
//           <span className="label">Pro Learner</span>
//         </div>
//       </div>
//       <div className="chart-description">Course completion rate</div>
//     </div>
//   </div>
// );

// const BuyingCourses = () => (
//   <div className="most-buying-courses-card">
//     <div className="card-title">Most Buying Courses</div>
//     <div className="course-progress-list">
//       {courseProgress.map((c) => (
//         <div key={c.name} className="progress-item">
//           <div className="course-name">{c.name}</div>
//           <div className="progress-bar-container">
//             <div
//               className="progress-bar"
//               style={{ width: `${c.percentage}%` }}
//             ></div>
//           </div>
//           <div className="course-percentage">{c.percentage}%</div>
//         </div>
//       ))}
//     </div>
//   </div>
// );

// const StaffContent = () => (
//   <div className="page-welcome-card">
//     <h2>Staff Management</h2>
//     <p>View, add, and manage faculty and administrative staff.</p>
//     <div className="card-info-box">
//       <h3>Current Staff Count: 45</h3>
//       <p>Faculty: 30 | Administration: 15</p>
//     </div>
//   </div>
// );

// const PlaceholderContent = ({ pageName }) => (
//   <div className="page-welcome-card">
//     <h2>{pageName}</h2>
//     <p>This section is under development.</p>
//   </div>
// );

// /* ---- Main Component ---- */

// const DashboardContent = () => {
//   const [activePage, setActivePage] = useState("Home");

//   const pages = {
//     Home: HomeContent,
//     Staff: StaffContent,
//     Professors: PlaceholderContent,
//     Students: PlaceholderContent,
//     Courses: PlaceholderContent,
//     Fees: PlaceholderContent,
//     Settings: PlaceholderContent,
//   };

//   const Page = pages[activePage] || HomeContent;

//   return (
//     <div className="dashboard-container">
//       <nav className="sidebar" role="navigation">
//         <ul>
//           {sidebarItems.map((item) => (
//             <li key={item}>
//               <button
//                 className={`sidebar-item ${
//                   activePage === item ? "active" : ""
//                 }`}
//                 onClick={() => setActivePage(item)}
//               >
//                 {item}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </nav>

//       <main className="main-content">
//         <Page pageName={activePage} />
//       </main>
//     </div>
//   );
// };

// export default DashboardContent;




import React, { useState } from "react";
import "../../styles/adminDashboard.css";

const sidebarItems = [
  "Home",
  "Professors",
  "Students",
  "Courses",
  "Staff",
  "Fees",
  "Settings",
];

const ordersData = [
  { title: "Full-Stack Web Development Bootcamp", quantity: 3, price: 550 },
  { title: "Data Analyst", quantity: 2, price: 560 },
  { title: "StartUp Entrepreneurship", quantity: 2, price: 700 },
  { title: "Java Programming", quantity: 1, price: 766 },
  { title: "Cyber Security", quantity: 2, price: 994 },
];

const courseProgress = [
  { name: "Data Analyst", percentage: 80 },
  { name: "Full Stack", percentage: 72 },
  { name: "Marketing", percentage: 65 },
];

const HomeContent = () => {
  return (
    <>
      <div className="cards-row">
        <MetricCard
          icon="fas fa-users"
          title="TOTAL STUDENTS"
          value="3280"
          change="80% increase in 20 days"
        />
        <MetricCard
          icon="fas fa-user-plus"
          title="NEW STUDENTS"
          value="245"
          change="50% increase in 20 days"
        />
        <MetricCard
          icon="fas fa-book-open"
          title="TOTAL COURSES"
          value="28"
          change="76% increase in 20 days"
        />
      </div>

      <div className="data-row">
        <RecentOrders />
        <Performance />
      </div>

      <BuyingCourses />
    </>
  );
};

const MetricCard = ({ icon, title, value, change }) => (
  <div className="card metric-card">
    <div className="card-info">
      <div className="card-title">{title}</div>
      <div className="card-value">{value}</div>
      <div className="card-percentage">{change}</div>
    </div>
  </div>
);

const RecentOrders = () => (
  <div className="recent-orders-table">
    <div className="table-header">Recent Orders</div>
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Qty</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {ordersData.map((o, i) => (
          <tr key={i}>
            <td>{o.title}</td>
            <td>{o.quantity}</td>
            <td>${o.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Performance = () => (
  <div className="overall-performance-card">
    <div className="card-title">Overall Performance</div>
    <div className="chart-wrapper">
      <div className="chart-circle">
        <div className="chart-inner-text">
          <span className="rate">80%</span>
          <span className="label">Pro Learner</span>
        </div>
      </div>
      <div className="chart-description">Course completion rate</div>
    </div>
  </div>
);

const BuyingCourses = () => (
  <div className="most-buying-courses-card">
    <div className="card-title">Most Buying Courses</div>
    <div className="course-progress-list">
      {courseProgress.map((c) => (
        <div key={c.name} className="progress-item">
          <div className="course-name">{c.name}</div>
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${c.percentage}%` }}
            ></div>
          </div>
          <div className="course-percentage">{c.percentage}%</div>
        </div>
      ))}
    </div>
  </div>
);

const StaffContent = () => (
  <div className="page-welcome-card">
    <h2>Staff Management</h2>
    <p>View, add, and manage faculty and administrative staff.</p>
    <div className="card-info-box">
      <h3>Current Staff Count: 45</h3>
      <p>Faculty: 30 | Administration: 15</p>
    </div>
  </div>
);

const PlaceholderContent = ({ pageName }) => (
  <div className="page-welcome-card">
    <h2>{pageName}</h2>
    <p>This section is under development.</p>
  </div>
);

/* ---- Main Component ---- */

const DashboardContent = () => {
  const [activePage, setActivePage] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pages = {
    Home: HomeContent,
    Staff: StaffContent,
    Professors: PlaceholderContent,
    Students: PlaceholderContent,
    Courses: PlaceholderContent,
    Fees: PlaceholderContent,
    Settings: PlaceholderContent,
  };

  const Page = pages[activePage] || HomeContent;

  return (
    <div className="dashboard-container">

      {/* HAMBURGER BUTTON */}
      <div
        className={`hamburger ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <nav className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`} role="navigation">
        <ul>
          {sidebarItems.map((item) => (
            <li key={item}>
              <button
                className={`sidebar-item ${activePage === item ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item);
                  setSidebarOpen(false);
                }}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <main className="main-content">
        <Page pageName={activePage} />
      </main>
    </div>
  );
};

export default DashboardContent;

