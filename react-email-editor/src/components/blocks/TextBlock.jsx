import React from "react";

export default function TextBlock({ data = {} }) {
  const style = { textAlign: data.align || "left", fontSize: (data.fontSize || 16) + "px", margin: "8px 0" };
  return <div style={style} dangerouslySetInnerHTML={{ __html: data.text || "" }} />;
}





// import React from 'react'

// export default function TextBlock({ node }) {
//   const style = {
//     textAlign: node.props.align || 'left',
//     fontSize: (node.props.fontSize || 16) + 'px',
//     margin: '8px 0'
//   }

//   return (
//     <div style={style} className="text-block" dangerouslySetInnerHTML={{ __html: node.props.text }} />
//   )
// }