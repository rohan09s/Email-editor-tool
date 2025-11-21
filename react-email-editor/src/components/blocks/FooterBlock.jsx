import React from "react";

export default function FooterBlock({ data = {} }) {
  const { text, small, align } = data;
  return (
    <div style={{ padding: "12px 0", fontSize: 13, color: "#666", textAlign: align || "center" }}>
      {text ? <div dangerouslySetInnerHTML={{ __html: text }} /> : null}
      {small ? <div style={{ marginTop: 8, fontSize: 12 }}>{small}</div> : null}
    </div>
  );
}







// import React from 'react'

// export default function FooterBlock({ node }) {
//   const { text, small, align } = node.props
//   const container = { padding: '12px 0', fontSize: 13, color: '#666', textAlign: align || 'center' }

//   return (
//     <div style={container}>
//       {text && <div dangerouslySetInnerHTML={{ __html: text }} />}
//       {small && <div style={{ marginTop: 8, fontSize: 12 }}>{small}</div>}
//     </div>
//   )
// }