import React from "react";
import { useStore } from "../store";
import HeaderBlock from "./blocks/HeaderBlock";
import TextBlock from "./blocks/TextBlock";
import ImageBlock from "./blocks/ImageBlock";
import ButtonBlock from "./blocks/ButtonBlock";
import ColumnsBlock from "./blocks/ColumnsBlock";
import SocialIconsBlock from "./blocks/SocialIconsBlock";
import FooterBlock from "./blocks/FooterBlock";

export default function EditorBlock({ block }) {
  const select = useStore((s) => s.select);
  const selectedId = useStore((s) => s.selectedId);
  const deleteBlock = useStore((s) => s.deleteBlock);
  const isSelected = selectedId === block.id;

  function handleClick(e) {
    e.stopPropagation();
    select(block.id);
  }

  function handleDelete(e) {
    e.stopPropagation();
    deleteBlock(block.id);
  }

  return (
    <div
      onClick={handleClick}
      className={`editor-block ${isSelected ? "selected" : ""}`}
      style={{
        position: "relative",
        border: isSelected ? "2px solid #4A90E2" : "1px solid #ccc",
        padding: "8px",
        borderRadius: "6px",
        marginBottom: "10px",
        background: "#fff"
      }}
    >
      {/* Delete Icon */}
      <button
        onClick={handleDelete}
        style={{
          position: "absolute",
          top: 4,
          right: 4,
          background: "#e63946",
          color: "#fff",
          border: "none",
          width: 22,
          height: 22,
          borderRadius: "50%",
          fontSize: 12,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        ✕
      </button>

      {block.type === "header" && <HeaderBlock data={block.data} />}
      {block.type === "text" && <TextBlock data={block.data} />}
      {block.type === "image" && <ImageBlock data={block.data} />}
      {block.type === "button" && <ButtonBlock data={block.data} />}
      {block.type === "columns" && <ColumnsBlock data={block.data} />}
      {block.type === "social" && <SocialIconsBlock data={block.data} />}
      {block.type === "footer" && <FooterBlock data={block.data} />}
    </div>
  );
}






// // src/components/EditorBlock.jsx
// import React from "react";
// import { useStore } from "../store";
// import HeaderBlock from "./blocks/HeaderBlock";
// import TextBlock from "./blocks/TextBlock";
// import ImageBlock from "./blocks/ImageBlock";
// import ButtonBlock from "./blocks/ButtonBlock";
// import ColumnsBlock from "./blocks/ColumnsBlock";
// import SocialIconsBlock from "./blocks/SocialIconsBlock";
// import FooterBlock from "./blocks/FooterBlock";

// export default function EditorBlock({ block }) {
//   const select = useStore((s) => s.select);
//   const deleteBlock = useStore((s) => s.deleteBlock);
//   const selectedId = useStore((s) => s.selectedId);
//   const isSelected = selectedId === block.id;

//   function handleClick(e) {
//     e.stopPropagation();
//     select(block.id);
//   }

//   // For columns block, extract its nested inner blocks from store to pass down
//   const blocks = useStore.getState().blocks;
//   let leftInner = [];
//   let rightInner = [];
//   if (block.type === "columns") {
//     const found = blocks.find((b) => b.id === block.id);
//     if (found) {
//       leftInner = found.leftInnerBlocks || [];
//       rightInner = found.rightInnerBlocks || [];
//     }
//   }

//   return (
//     <div
//       onClick={handleClick}
//       className="editor-block"
//       style={{
//         border: isSelected ? "2px solid #4a90e2" : "1px dashed #ccc",
//         padding: 12,
//         marginBottom: 10,
//         borderRadius: 6,
//         cursor: "pointer",
//         background: "#fff",
//         position: "relative",
//       }}
//     >
//       {isSelected && (
//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             deleteBlock(block.id);
//           }}
//           style={{
//             position: "absolute",
//             top: -10,
//             right: -10,
//             background: "red",
//             color: "white",
//             border: "none",
//             borderRadius: "50%",
//             width: 24,
//             height: 24,
//             cursor: "pointer",
//             fontSize: 12,
//           }}
//         >
//           ✕
//         </button>
//       )}

//       {block.type === "header" && <HeaderBlock data={block.data} />}
//       {block.type === "text" && <TextBlock data={block.data} />}
//       {block.type === "image" && <ImageBlock data={block.data} />}
//       {block.type === "button" && <ButtonBlock data={block.data} />}
//       {block.type === "columns" && <ColumnsBlock data={block.data} leftInnerBlocks={leftInner} rightInnerBlocks={rightInner} id={block.id} />}
//       {block.type === "social" && <SocialIconsBlock data={block.data} />}
//       {block.type === "footer" && <FooterBlock data={block.data} />}
//     </div>
//   );
// }







// import React from "react";
// import { useStore } from "../store";

// import HeaderBlock from "./blocks/HeaderBlock";
// import TextBlock from "./blocks/TextBlock";
// import ImageBlock from "./blocks/ImageBlock";
// import ButtonBlock from "./blocks/ButtonBlock";
// import ColumnsBlock from "./blocks/ColumnsBlock";
// import SocialIconsBlock from "./blocks/SocialIconsBlock";
// import FooterBlock from "./blocks/FooterBlock";

// export default function EditorBlock({ block }) {
//   const select = useStore((s) => s.select);
//   const deleteBlock = useStore((s) => s.deleteBlock);
//   const selectedId = useStore((s) => s.selectedId);

//   const isSelected = selectedId === block.id;

//   function handleClick(e) {
//     e.stopPropagation();
//     select(block.id);
//   }

//   return (
//     <div
//       onClick={handleClick}
//       className="editor-block"
//       style={{
//         border: isSelected ? "2px solid #4a90e2" : "1px dashed #ccc",
//         padding: 12,
//         marginBottom: 10,
//         borderRadius: 6,
//         cursor: "pointer",
//         background: "#fff",
//         position: "relative",
//       }}
//     >
//       {/* DELETE BUTTON */}
//       {isSelected && (
//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             deleteBlock(block.id);
//           }}
//           style={{
//             position: "absolute",
//             top: -10,
//             right: -10,
//             background: "red",
//             color: "white",
//             border: "none",
//             borderRadius: "50%",
//             width: 24,
//             height: 24,
//             cursor: "pointer",
//             fontSize: 12,
//           }}
//         >
//           ✕
//         </button>
//       )}

//       {/* RENDER BLOCK */}
//       {block.type === "header" && <HeaderBlock data={block.data} />}
//       {block.type === "text" && <TextBlock data={block.data} />}
//       {block.type === "image" && <ImageBlock data={block.data} />}
//       {block.type === "button" && <ButtonBlock data={block.data} />}
//       {block.type === "columns" && <ColumnsBlock data={block.data} />}
//       {block.type === "social" && <SocialIconsBlock data={block.data} />}
//       {block.type === "footer" && <FooterBlock data={block.data} />}
//     </div>
//   );
// }









// import React from "react";
// import { useStore } from "../store";
// import HeaderBlock from "./blocks/HeaderBlock";
// import TextBlock from "./blocks/TextBlock";
// import ImageBlock from "./blocks/ImageBlock";
// import ButtonBlock from "./blocks/ButtonBlock";
// import ColumnsBlock from "./blocks/ColumnsBlock";
// import SocialIconsBlock from "./blocks/SocialIconsBlock";
// import FooterBlock from "./blocks/FooterBlock";

// export default function EditorBlock({ block }) {
//   const select = useStore((s) => s.select);
//   const selectedId = useStore((s) => s.selectedId);
//   const isSelected = selectedId === block.id;

//   function handleClick(e) {
//     e.stopPropagation();
//     select(block.id);
//   }

//   return (
//     <div
//       onClick={handleClick}
//       className={`editor-block ${isSelected ? "selected" : ""}`}
//     >
//       {block.type === "header" && <HeaderBlock data={block.data} />}
//       {block.type === "text" && <TextBlock data={block.data} />}
//       {block.type === "image" && <ImageBlock data={block.data} />}
//       {block.type === "button" && <ButtonBlock data={block.data} />}
//       {block.type === "columns" && <ColumnsBlock data={block.data} />}
//       {block.type === "social" && <SocialIconsBlock data={block.data} />}
//       {block.type === "footer" && <FooterBlock data={block.data} />}
//     </div>
//   );
// }






// import React from "react";
// import { useStore } from "../store";

// function EditorBlock({ block }) {
//   const updateBlock = useStore((state) => state.updateBlock);

//   // Safety check
//   if (!block) {
//     return (
//       <div style={{ padding: "10px", background: "#ffdddd", color: "#900" }}>
//         ⚠ Error: Block is missing or corrupted
//       </div>
//     );
//   }

//   return (
//     <div style={{ border: "1px solid #ddd", padding: "15px", background: "#fff", borderRadius: 4 }}>
//       <h4 style={{ textTransform: "capitalize" }}>{block.type} Block</h4>

//       {/* TEXT BLOCK */}
//       {block.type === "text" && (
//         <textarea
//           style={{ width: "100%", height: "80px" }}
//           value={block.data.text || ""}
//           onChange={(e) =>
//             updateBlock(block.id, { text: e.target.value })
//           }
//         />
//       )}

//       {/* IMAGE BLOCK */}
//       {block.type === "image" && (
//         <input
//           type="text"
//           style={{ width: "100%" }}
//           placeholder="Image URL"
//           value={block.data.url || ""}
//           onChange={(e) =>
//             updateBlock(block.id, { url: e.target.value })
//           }
//         />
//       )}

//       {/* BUTTON BLOCK */}
//       {block.type === "button" && (
//         <>
//           <input
//             type="text"
//             placeholder="Button label"
//             style={{ width: "100%", marginBottom: "8px" }}
//             value={block.data.label || ""}
//             onChange={(e) =>
//               updateBlock(block.id, { label: e.target.value })
//             }
//           />
//           <input
//             type="text"
//             placeholder="Button link"
//             style={{ width: "100%" }}
//             value={block.data.href || ""}
//             onChange={(e) =>
//               updateBlock(block.id, { href: e.target.value })
//             }
//           />
//         </>
//       )}
//     </div>
//   );
// }

// export default EditorBlock;






// import React from 'react'
// import { useStore } from '../store'
// import TextBlock from './blocks/TextBlock'
// import ImageBlock from './blocks/ImageBlock'
// import ButtonBlock from './blocks/ButtonBlock'
// import HeaderBlock from './blocks/HeaderBlock'
// import ColumnsBlock from './blocks/ColumnsBlock'
// import FooterBlock from './blocks/FooterBlock'
// import SocialIconsBlock from './blocks/SocialIconsBlock'

// export default function EditorBlock({ node }) {
//   const select = useStore(state => state.select)
//   const selectedId = useStore(state => state.selectedId)
//   const deleteBlock = useStore(state => state.deleteBlock)

//   const isSelected = selectedId === node.id

//   function onClick(e) {
//     e.stopPropagation()
//     select(node.id)
//   }

//   function onDelete(e) {
//     e.stopPropagation()
//     if (!confirm('Delete this block?')) return
//     deleteBlock(node.id)
//   }

//   return (
//     <div className={`editor-block ${isSelected ? 'selected' : ''}`} onClick={onClick}>
//       <div className="block-controls">
//         <span className="block-type">{node.type}</span>
//         <button className="btn-sm" onClick={onDelete}>Delete</button>
//       </div>

//       <div className="block-content">
//         {node.type === 'text' && <TextBlock node={node} />}
//         {node.type === 'image' && <ImageBlock node={node} />}
//         {node.type === 'button' && <ButtonBlock node={node} />}
//         {node.type === 'header' && <HeaderBlock node={node} />}
//         {node.type === 'columns' && <ColumnsBlock node={node} />}
//         {node.type === 'footer' && <FooterBlock node={node} />}
//         {node.type === 'social' && <SocialIconsBlock node={node} />}
//       </div>
//     </div>
//   )
// }







// import React from 'react'
// import useStore from '../store'
// import TextBlock from './blocks/TextBlock'
// import ImageBlock from './blocks/ImageBlock'
// import ButtonBlock from './blocks/ButtonBlock'

// export default function EditorBlock({ node }) {
//   const select = useStore(state => state.select)
//   const selectedId = useStore(state => state.selectedId)
//   const deleteBlock = useStore(state => state.deleteBlock)

//   const isSelected = selectedId === node.id

//   function onClick(e) {
//     e.stopPropagation()
//     select(node.id)
//   }

//   function onDelete(e) {
//     e.stopPropagation()
//     if (!confirm('Delete this block?')) return
//     deleteBlock(node.id)
//   }

//   return (
//     <div className={`editor-block ${isSelected ? 'selected' : ''}`} onClick={onClick}>
//       <div className="block-controls">
//         <span className="block-type">{node.type}</span>
//         <button className="btn-sm" onClick={onDelete}>Delete</button>
//       </div>

//       <div className="block-content">
//         {node.type === 'text' && <TextBlock node={node} />}
//         {node.type === 'image' && <ImageBlock node={node} />}
//         {node.type === 'button' && <ButtonBlock node={node} />}
//       </div>
//     </div>
//   )
// }