import React from "react";
import Toolbox from "./components/Toolbox";
import Canvas from "./components/Canvas";
import Inspector from "./components/Inspector";
import { useStore } from "./store";

export default function App() {
  const exportHTML = useStore((s) => s.exportHTML);

  function handleExportDownload() {
    const html = exportHTML();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "email.html";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="brand">
          <h1>React Email Builder</h1>
          <p className="muted">Drag · Edit · Export</p>
        </div>

        <div className="header-actions">
          <button className="btn" onClick={handleExportDownload}>
            Export HTML
          </button>
        </div>
      </header>

      <div className="layout">
        <aside className="left-panel">
          <Toolbox />
        </aside>

        <main className="center-panel">
          <Canvas />
        </main>

        <aside className="right-panel">
          <Inspector />
        </aside>
      </div>

      <footer className="app-footer">Built with ❤️ — for your convenience</footer>
    </div>
  );
}





// import React from "react";
// import Toolbox from "./components/Toolbox";
// import Canvas from "./components/Canvas";
// import Inspector from "./components/Inspector";

// function App() {
//   return (
//     <div style={{ display: "flex", height: "100vh" }}>
//       <Toolbox />
//       <Canvas />
//       <Inspector />
//     </div>
//   );
// }

// export default App;






// import React from 'react'
// import Toolbox from './components/Toolbox'
// import Canvas from './components/Canvas'
// import Inspector from './components/Inspector'
// import useStore from './store'

// export default function App() {
//   const reset = useStore(state => state.reset)

//   function onExport() {
//     const html = useStore.getState().exportHTML()
//     const w = window.open('', '_blank')
//     w.document.write(html)
//     w.document.close()
//   }

//   return (
//     <div className="app">
//       <header className="app-header">
//         <h1>React Email Editor</h1>
//         <div className="header-actions">
//           <button onClick={onExport}>Export HTML</button>
//           <button onClick={reset}>Reset</button>
//         </div>
//       </header>

//       <div className="workspace">
//         <aside className="left">
//           <Toolbox />
//         </aside>

//         <main className="center">
//           <Canvas />
//         </main>

//         <aside className="right">
//           <Inspector />
//         </aside>
//       </div>

//       <footer className="app-footer">Built with ❤️ — for your convenience</footer>
//     </div>
//   )
// }
