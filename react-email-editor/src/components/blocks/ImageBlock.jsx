import React from "react";

export default function ImageBlock({ data = {} }) {
  const url = data.url || data.src || "";
  const alt = data.alt || "";

  return (
    <div style={{ textAlign: "center", padding: "8px 0" }}>
      {url ? (
        <img src={url} alt={alt} style={{ maxWidth: "100%", height: "auto", borderRadius: 4, boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }} />
      ) : (
        <div style={{ border: "1px dashed #e6eef7", padding: 20, borderRadius: 6, color: "#6b7280", background: "#fbfdff" }}>
          No image — add via Inspector (URL or upload)
        </div>
      )}
    </div>
  );
}






// import React from "react";

// export default function ImageBlock({ data = {} }) {
//   const url = data.url || "";
//   const alt = data.alt || "";

//   return (
//     <div style={{ textAlign: "center", padding: "8px 0" }}>
//       {url ? (
//         <img
//           src={url}
//           alt={alt}
//           style={{
//             maxWidth: "100%",
//             height: "auto",
//             borderRadius: 4,
//             boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
//           }}
//         />
//       ) : (
//         <div
//           style={{
//             border: "1px dashed #e6eef7",
//             padding: 20,
//             borderRadius: 6,
//             color: "#6b7280",
//             background: "#fbfdff",
//           }}
//         >
//           No image — add via Inspector (URL or upload)
//         </div>
//       )}
//     </div>
//   );
// }






// import React from "react";

// export default function ImageBlock({ data = {} }) {
//   return (
//     <div style={{ textAlign: "center", padding: "8px 0" }}>
//       <img src={data.url || ""} alt={data.alt || ""} style={{ maxWidth: "100%", height: "auto", borderRadius: 4 }} />
//     </div>
//   );
// }






// import React from 'react'

// export default function ImageBlock({ node }) {
//   return (
//     <div style={{ textAlign: 'center', padding: '8px 0' }}>
//       <img src={node.props.src} alt={node.props.alt || ''} style={{ maxWidth: '100%', height: 'auto', borderRadius: 4 }} />
//     </div>
//   )
// }