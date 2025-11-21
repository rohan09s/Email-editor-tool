import React from "react";

export default function SocialIconsBlock({ data = {} }) {
  const platforms = data.platforms || [];
  return (
    <div style={{ padding: "8px 0", textAlign: "center" }}>
      <div style={{ display: "inline-flex", gap: 12 }}>
        {platforms.map((p, i) => {
          const href = p.href || "#";
          const icon = p.iconDataUrl;
          if (icon) {
            return <a key={i} href={href} target="_blank" rel="noreferrer"><img src={icon} alt={p.name} style={{ width: 20, height: 20 }} /></a>;
          }
          const emoji = p.name === "facebook" ? "🔵" : p.name === "twitter" ? "🐦" : p.name === "instagram" ? "📸" : p.name === "linkedin" ? "💼" : "🔗";
          return <a key={i} href={href} target="_blank" rel="noreferrer" style={{ fontSize: 18 }}>{emoji}</a>;
        })}
      </div>
    </div>
  );
}





// import React from "react";

// export default function SocialIconsBlock({ data = {} }) {
//   const platforms = data.platforms || [];
//   return (
//     <div style={{ padding: "8px 0", textAlign: "center" }}>
//       <div style={{ display: "inline-flex", gap: 12 }}>
//         {platforms.map((p, i) => {
//           const emoji = p.name === "facebook" ? "🔵" : p.name === "twitter" ? "🐦" : p.name === "instagram" ? "📸" : p.name === "linkedin" ? "💼" : "🔗";
//           return (
//             <a key={i} href={p.href || "#"} style={{ textDecoration: "none", fontSize: 18 }} target="_blank" rel="noreferrer">
//               {emoji}
//             </a>
//           );
//         })}
//       </div>
//     </div>
//   );
// }









// import React from 'react'

// export default function SocialIconsBlock({ node }) {
//   // simple emoji-based icons for the editor
//   const platforms = node.props.platforms || [] // array of {name, href}
//   return (
//     <div style={{ padding: '8px 0', textAlign: 'center' }}>
//       <div style={{ display: 'inline-flex', gap: 12, alignItems: 'center' }}>
//         {platforms.map((p, i) => (
//           <a key={i} href={p.href || '#'} style={{ textDecoration: 'none', fontSize: 20 }} target="_blank" rel="noreferrer">
//             {p.name === 'facebook' ? '🔵' :
//              p.name === 'twitter' ? '🐦' :
//              p.name === 'instagram' ? '📸' :
//              p.name === 'linkedin' ? '💼' : '🔗'}
//           </a>
//         ))}
//       </div>
//     </div>
//   )
// }