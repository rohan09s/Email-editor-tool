import React from "react";

export default function ButtonBlock({ data = {} }) {
  const style = {
    display: "inline-block",
    padding: data.padding || "10px 16px",
    background: data.background || "#2563eb",
    color: data.color || "#fff",
    borderRadius: 6,
    textDecoration: "none",
  };

  return (
    <div style={{ textAlign: "center", padding: "12px 0" }}>
      <a href={data.href || "#"} style={style}>
        {data.label || "Button"}
      </a>
    </div>
  );
}









// import React from 'react'

// export default function ButtonBlock({ node }) {
//   const style = {
//     display: 'inline-block',
//     padding: node.props.padding || '10px 16px',
//     background: node.props.background || '#2563eb',
//     color: node.props.color || '#fff',
//     borderRadius: 6,
//     textDecoration: 'none'
//   }

//   return (
//     <div style={{ textAlign: 'center', padding: '12px 0' }}>
//       <a href={node.props.href || '#'} style={style}>{node.props.label}</a>
//     </div>
//   )
// }