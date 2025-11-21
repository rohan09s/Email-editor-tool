import React from "react";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";

export default function DragDropWrapper({ onDragEnd, children }) {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="canvas">
        {(provided) => (
          <div {...provided.droppableProps} ref={provided.innerRef}>
            {children}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}




// import React from "react";
// import { DragDropContext, Droppable } from "@hello-pangea/dnd";

// function DragDropWrapper({ blocks, onDragEnd, children }) {
//   return (
//     <DragDropContext onDragEnd={onDragEnd}>
//       <Droppable droppableId="canvas">
//         {(provided) => (
//           <div
//             {...provided.droppableProps}
//             ref={provided.innerRef}
//             style={{ minHeight: "400px" }}
//           >
//             {children}
//             {provided.placeholder}
//           </div>
//         )}
//       </Droppable>
//     </DragDropContext>
//   );
// }

// export default DragDropWrapper;