import React from "react";
import { useStore } from "../store";

export default function Toolbox() {
  const addBlock = useStore((s) => s.addBlock);

  const btnClass = "block-btn";

  return (
    <div>
      <h3>Blocks</h3>
      <div style={{ display: "flex", flexDirection: "column", marginTop: 8 }}>
        <button className={btnClass} onClick={() => addBlock("header")}>+ Header</button>
        <button className={btnClass} onClick={() => addBlock("text")}>+ Text</button>
        <button className={btnClass} onClick={() => addBlock("image")}>+ Image</button>
        <button className={btnClass} onClick={() => addBlock("button")}>+ Button</button>
        <button className={btnClass} onClick={() => addBlock("columns")}>+ Columns</button>
        <button className={btnClass} onClick={() => addBlock("social")}>+ Social</button>
        <button className={btnClass} onClick={() => addBlock("footer")}>+ Footer</button>
      </div>
    </div>
  );
}






// import React from "react";
// import { useStore } from "../store";

// function Toolbox() {
//   const { addBlock } = useStore();

//   return (
//     <div style={{ width: "240px", padding: "20px", background: "#fff" }}>
//       <h3>Blocks</h3>

//       {[
//         "header",
//         "text",
//         "image",
//         "button",
//         "columns",
//         "social",
//         "footer",
//       ].map((b) => (
//         <button
//           key={b}
//           style={{ width: "100%", marginTop: "10px" }}
//           onClick={() => addBlock(b)}
//         >
//           + Add {b.toUpperCase()}
//         </button>
//       ))}
//     </div>
//   );
// }

// export default Toolbox;










// import React from 'react'
// import useStore from '../store'
// import { generateId } from '../utils/generateId'

// export default function Toolbox() {
//   const addBlock = useStore(state => state.addBlock)

//   function onAdd(type) {
//     const newBlock = {
//       id: generateId(type),
//       type,
//       props:
//         type === 'text'
//           ? { text: 'Editable text', align: 'left', fontSize: 16 }
//           : type === 'image'
//           ? { src: 'https://via.placeholder.com/600x200', alt: 'Image' }
//           : type === 'button'
//           ? { label: 'Button', href: '#', background: '#2563eb', color: '#ffffff', padding: '10px 16px' }
//           : type === 'header'
//           ? { logoText: 'Company', logoUrl: '', nav1: 'Home', nav2: 'Products', nav3: 'Contact', align: 'left' }
//           : type === 'columns'
//           ? { columns: 2, leftHtml: '<h3>Left column</h3><p>Text here</p>', rightHtml: '<h3>Right column</h3><p>Text here</p>', leftImage: '', rightImage: '' }
//           : type === 'footer'
//           ? { text: '<strong>Company</strong> — 123 Main St, City', small: 'You received this email because...', align: 'center' }
//           : // social
//             { platforms: [{ name: 'facebook', href: '#' }, { name: 'twitter', href: '#' }, { name: 'linkedin', href: '#' }] }
//     }
//     addBlock('root', newBlock)
//   }

//   return (
//     <div className="toolbox">
//       <h3>Blocks</h3>
//       <div className="tool-list">
//         <button className="tool" onClick={() => onAdd('text')}>+ Text</button>
//         <button className="tool" onClick={() => onAdd('image')}>+ Image</button>
//         <button className="tool" onClick={() => onAdd('button')}>+ Button</button>
//         <hr />
//         <button className="tool" onClick={() => onAdd('header')}>+ Header</button>
//         <button className="tool" onClick={() => onAdd('columns')}>+ Columns</button>
//         <button className="tool" onClick={() => onAdd('footer')}>+ Footer</button>
//         <button className="tool" onClick={() => onAdd('social')}>+ Social Icons</button>
//       </div>

//       <div className="help">
//         <small>Click a block to add. Select a block to edit on the right.</small>
//       </div>
//     </div>
//   )
// }



// import React from 'react'
// import useStore from '../store'
// import { generateId } from '../utils/generateId'

// export default function Toolbox() {
//   const addBlock = useStore(state => state.addBlock)

//   function onAdd(type) {
//     const newBlock = {
//       id: generateId(type),
//       type,
//       props:
//         type === 'text'
//           ? { text: 'Editable text', align: 'left', fontSize: 16 }
//           : type === 'image'
//           ? { src: 'https://via.placeholder.com/600x200', alt: 'Image' }
//           : { label: 'Button', href: '#', background: '#2563eb', color: '#ffffff', padding: '10px 16px' }
//     }
//     addBlock('root', newBlock)
//   }

//   return (
//     <div className="toolbox">
//       <h3>Blocks</h3>
//       <div className="tool-list">
//         <button className="tool" onClick={() => onAdd('text')}>+ Text</button>
//         <button className="tool" onClick={() => onAdd('image')}>+ Image</button>
//         <button className="tool" onClick={() => onAdd('button')}>+ Button</button>
//       </div>

//       <div className="help">
//         <small>Click a block to add. Select a block to edit on the right.</small>
//       </div>
//     </div>
//   )
// }