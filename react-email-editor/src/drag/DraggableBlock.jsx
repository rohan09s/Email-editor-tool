// src/drag/DraggableBlock.jsx
import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import EditorBlock from "../components/EditorBlock";

/**
 * props:
 * - block: block object
 * - index: index in the list it lives in
 */
export default function DraggableBlock({ block, index }) {
  return (
    <Draggable draggableId={block.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          style={{
            marginBottom: 10,
            userSelect: "none",
            ...provided.draggableProps.style,
          }}
        >
          <div {...provided.dragHandleProps} style={{ padding: 6, cursor: "grab", color: "#6b7280", fontSize: 12 }}>
            ⠿ Drag
          </div>
          <EditorBlock block={block} />
        </div>
      )}
    </Draggable>
  );
}








// import React from "react";
// import { Draggable } from "@hello-pangea/dnd";
// import EditorBlock from "../components/EditorBlock";

// export default function DraggableBlock({ block, index }) {
//   return (
//     <Draggable draggableId={block.id} index={index}>
//       {(provided, snapshot) => (
//         <div
//           ref={provided.innerRef}
//           {...provided.draggableProps}
//           style={{
//             marginBottom: 10,
//             userSelect: "none",
//             ...provided.draggableProps.style,
//           }}
//         >
//           <div {...provided.dragHandleProps} style={{ padding: 6, cursor: "grab", color: "#6b7280", fontSize: 12 }}>
//             ⠿ Drag
//           </div>
//           <EditorBlock block={block} />
//         </div>
//       )}
//     </Draggable>
//   );
// }





// import React from "react";
// import { Draggable } from "@hello-pangea/dnd";
// import EditorBlock from "../components/EditorBlock";

// function DraggableBlock({ block, index }) {
//   return (
//     <Draggable draggableId={block.id} index={index}>
//       {(provided) => (
//         <div
//           ref={provided.innerRef}
//           {...provided.draggableProps}
//           style={{
//             marginBottom: "10px",
//             ...provided.draggableProps.style,
//           }}
//         >
//           <div {...provided.dragHandleProps}>
//             <div
//               style={{
//                 background: "#eee",
//                 padding: "5px",
//                 textAlign: "center",
//                 cursor: "grab",
//                 fontSize: "12px",
//               }}
//             >
//               ⠿ Drag to Move
//             </div>
//           </div>

//           <EditorBlock block={block} />
//         </div>
//       )}
//     </Draggable>
//   );
// }

// export default DraggableBlock;