// import React, { useState } from "react";

// const tabs = [
//   { id: "home", label: "Home", content: "Welcome to the Home tab!" },
//   { id: "profile", label: "Profile", content: "This is your Profile." },
//   { id: "settings", label: "Settings", content: "Adjust your Settings here." },
// ];

// export default function TabSwitcher() {
//   const [activeTab, setActiveTab] = useState(tabs[0].id);

//   return (
//     <div className="tab-switcher">
//       <h1>Tab Switcher</h1>

//       <div className="tab-buttons">
//         {tabs.map((tab) => (
//           <button
//             key={tab.id}
//             data-testid={`tab-button-${tab.id}`}
//             className={activeTab === tab.id ? "active" : ""}
//             onClick={() => setActiveTab(tab.id)}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       <div className="tab-content" data-testid="tab-content">
//         {tabs.find((tab) => tab.id === activeTab)?.content}
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";

function TabSwicher() {
  const tabs = [
    { id: "home", label: "Home", content: "Welcome to the Home tab!" },
    { id: "profile", label: "Profile", content: "This is your Profile." },
    {
      id: "settings",
      label: "Settings",
      content: "Adjust your Settings here.",
    },
  ];
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  console.log(activeTab);
  return (
    <div className="tab-switcher">
      <h1>Tab Switcer</h1>

      <div className="tab-buttons">
        {tabs.map((tab, index) => {
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
              }}
            >
              {tab.label}
            </button>
          );
        })}
        <div className="tab-content" data-testid="tab-content">
          {tabs.find((tab)=> tab.id === activeTab)?.content}
        </div>
      </div>
    </div>
  );
}

export default TabSwicher;
