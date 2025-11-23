// import AIImplementation from "./component/AIImplementation"
// import ChartWidget from "./component/ChartWidget"
// import DateTimePicker from "./component/DateTimePicker"
// import MultiDocumentUpload from "./component/MultiDocumentUpload"
// import MultiSelectDropdown from "./component/MultiSelectDropdown"

// function App() {
//   return (
//     <>
//      <DateTimePicker />
//      <MultiSelectDropdown />
//        <ChartWidget />
//        <MultiDocumentUpload />
//       <AIImplementation/>
//     </>
//   )
// }

// export default App
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import AIImplementation from "./component/AIImplementation";
import ChartWidget from "./component/ChartWidget";
import DateTimePicker from "./component/DateTimePicker";
import MultiDocumentUpload from "./component/MultiDocumentUpload";
import MultiSelectDropdown from "./component/MultiSelectDropdown";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="dashboard-container">
        {/* ---------------- Sidebar ---------------- */}
        <aside className="sidebar">
          <h2 className="sidebar-title">Task😊</h2>

          <ul className="sidebar-menu">
            <li>
              <Link to="/task1">Task 1 - Date & Time</Link>
            </li>
            <li>
              <Link to="/task2">Task 2 - Dropdown</Link>
            </li>
            <li>
              <Link to="/task3">Task 3 - Chart</Link>
            </li>
            <li>
              <Link to="/task4">Task 4 - Upload Docs</Link>
            </li>
            <li>
              <Link to="/task5">Task 5 - AI Demo</Link>
            </li>
          </ul>
        </aside>

        {/* ---------------- Main Content ---------------- */}
        <main className="content">
          <Routes>
            <Route
              path="/"
              element={<h2>Select any task from the sidebar</h2>}
            />

            <Route path="/task1" element={<DateTimePicker />} />
            <Route path="/task2" element={<MultiSelectDropdown />} />
            <Route path="/task3" element={<ChartWidget />} />
            <Route path="/task4" element={<MultiDocumentUpload />} />
            <Route path="/task5" element={<AIImplementation />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
