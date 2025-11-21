import React from "react";

export default function HeaderBlock({ data = {} }) {
  const { logoText, logoUrl, nav1, nav2, nav3, align } = data;

  const justify =
    align === "center"
      ? "center"
      : align === "right"
      ? "flex-end"
      : "flex-start";

  return (
    <div style={{ padding: "12px 0" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: justify,
          gap: 12,
        }}
      >
        {/* LOGO IMAGE OR TEXT */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={logoText || "Logo"}
              style={{ height: 40 }}
            />
          ) : (
            <div style={{ fontWeight: 700 }}>{logoText || "Company"}</div>
          )}
        </div>

        {/* NAV LINKS */}
        <div style={{ display: "flex", gap: 12, marginLeft: "auto" }}>
          {nav1 && <div>{nav1}</div>}
          {nav2 && <div>{nav2}</div>}
          {nav3 && <div>{nav3}</div>}
        </div>
      </div>
    </div>
  );
}






// import React from "react";

// export default function HeaderBlock({ data = {} }) {
//   const { logoText, logoUrl, nav1, nav2, nav3, align } = data;
//   const justify = align === "center" ? "center" : align === "right" ? "space-between" : "flex-start";

//   return (
//     <div style={{ padding: "12px 0" }}>
//       <div style={{ display: "flex", alignItems: "center", justifyContent: justify, gap: 12 }}>
//         <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//           {logoUrl ? <img src={logoUrl} alt={logoText || "Logo"} style={{ height: 40 }} /> : <div style={{ fontWeight: 700 }}>{logoText || "Company"}</div>}
//         </div>
//         <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
//           {nav1 && <div>{nav1}</div>}
//           {nav2 && <div>{nav2}</div>}
//           {nav3 && <div>{nav3}</div>}
//         </div>
//       </div>
//     </div>
//   );
// }






// import React from 'react'

// export default function HeaderBlock({ node }) {
//   const { logoText, logoUrl, nav1, nav2, nav3, align } = node.props
//   const style = {
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: align === 'center' ? 'center' : align === 'right' ? 'space-between' : 'flex-start',
//     gap: 12,
//     padding: '12px 0'
//   }

//   return (
//     <div style={{ padding: '8px 0' }}>
//       <div style={style}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//           {logoUrl ? (
//             <img src={logoUrl} alt={logoText || 'Logo'} style={{ height: 40, objectFit: 'contain' }} />
//           ) : (
//             <div style={{ fontWeight: 700, fontSize: 18 }}>{logoText || 'Company'}</div>
//           )}
//         </div>

//         <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center' }}>
//           {nav1 && <div style={{ fontSize: 14 }}>{nav1}</div>}
//           {nav2 && <div style={{ fontSize: 14 }}>{nav2}</div>}
//           {nav3 && <div style={{ fontSize: 14 }}>{nav3}</div>}
//         </div>
//       </div>
//     </div>
//   )
// }