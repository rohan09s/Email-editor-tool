// src/components/blocks/ColumnsBlock.jsx
import React from "react";
import { Droppable } from "@hello-pangea/dnd";
import DraggableBlock from "../../drag/DraggableBlock";

export default function ColumnsBlock({ data = {}, leftInnerBlocks = [], rightInnerBlocks = [], id }) {
  const cols = data.columns || 2;
  const leftHtml = data.leftHtml || "";
  const rightHtml = data.rightHtml || "";
  const leftImage = data.leftUploadedImage || data.leftImage || "";
  const rightImage = data.rightUploadedImage || data.rightImage || "";

  const colStyle = { flex: 1, minWidth: 0 };

  if (cols === 1) {
    return (
      <div style={{ padding: "8px 0" }}>
        {leftImage ? <img src={leftImage} alt="" style={{ maxWidth: "100%", marginBottom: 8 }} /> : null}
        <div dangerouslySetInnerHTML={{ __html: leftHtml }} />
        {/* left inner blocks droppable */}
        <Droppable droppableId={`col-${id}-left`}>
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
              {(leftInnerBlocks || []).map((b, idx) => (
                <DraggableBlock key={b.id} block={b} index={idx} />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", gap: 12, padding: "8px 0" }}>
      {/* LEFT */}
      <div style={colStyle}>
        {leftImage ? <img src={leftImage} alt="" style={{ maxWidth: "100%", marginBottom: 8, maxHeight: 150 }} /> : null}
        <div dangerouslySetInnerHTML={{ __html: leftHtml }} />

        {/* left inner blocks */}
        <div style={{ marginTop: 8 }}>
          <Droppable droppableId={`col-${id}-left`}>
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                {(leftInnerBlocks || []).map((b, idx) => (
                  <DraggableBlock key={b.id} block={b} index={idx} />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </div>
      </div>

      {/* RIGHT */}
      <div style={colStyle}>
        {rightImage ? <img src={rightImage} alt="" style={{ maxWidth: "100%", marginBottom: 8, maxHeight: 150 }} /> : null}
        <div dangerouslySetInnerHTML={{ __html: rightHtml }} />

        <div style={{ marginTop: 8 }}>
          <Droppable droppableId={`col-${id}-right`}>
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                {(rightInnerBlocks || []).map((b, idx) => (
                  <DraggableBlock key={b.id} block={b} index={idx} />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </div>
      </div>
    </div>
  );
}




// import React from "react";

// export default function ColumnsBlock({ data = {} }) {
//   const cols = data.columns || 2;

//   const leftHtml = data.leftHtml || "";
//   const rightHtml = data.rightHtml || "";

//   const leftImage = data.leftImage || "";
//   const rightImage = data.rightImage || "";

//   const colStyle = { flex: 1, minWidth: 0 };

//   if (cols === 1) {
//     return (
//       <div style={{ padding: "8px 0" }}>
//         {leftImage ? (
//           <img
//             src={leftImage}
//             alt=""
//             style={{ maxWidth: "100%", marginBottom: 8 }}
//           />
//         ) : null}

//         <div dangerouslySetInnerHTML={{ __html: leftHtml }} />
//       </div>
//     );
//   }

//   return (
//     <div style={{ display: "flex", gap: 12, padding: "8px 0" }}>
//       {/* LEFT COLUMN */}
//       <div style={colStyle}>
//         {leftImage ? (
//           <img
//             src={leftImage}
//             alt=""
//             style={{
//               maxWidth: "100%",
//               maxHeight: 150,
//               marginBottom: 8,
//               objectFit: "cover",
//             }}
//           />
//         ) : null}
//         <div dangerouslySetInnerHTML={{ __html: leftHtml }} />
//       </div>

//       {/* RIGHT COLUMN */}
//       <div style={colStyle}>
//         {rightImage ? (
//           <img
//             src={rightImage}
//             alt=""
//             style={{
//               maxWidth: "100%",
//               maxHeight: 150,
//               marginBottom: 8,
//               objectFit: "cover",
//             }}
//           />
//         ) : null}
//         <div dangerouslySetInnerHTML={{ __html: rightHtml }} />
//       </div>
//     </div>
//   );
// }







// import React from "react";

// export default function ColumnsBlock({ data = {} }) {
//   const cols = data.columns || 2;
//   const left = data.leftHtml || "";
//   const right = data.rightHtml || "";
//   const leftImage = data.leftImage || "";
//   const rightImage = data.rightImage || "";

//   const colStyle = { flex: 1, minWidth: 0 };

//   if (cols === 1) {
//     return (
//       <div style={{ padding: "8px 0" }}>
//         {leftImage ? <img src={leftImage} alt="" style={{ maxWidth: "100%", marginBottom: 8 }} /> : null}
//         <div dangerouslySetInnerHTML={{ __html: left }} />
//       </div>
//     );
//   }

//   return (
//     <div style={{ display: "flex", gap: 12, padding: "8px 0" }}>
//       <div style={colStyle}>
//         {leftImage ? <img src={leftImage} alt="" style={{ maxWidth: "100%", marginBottom: 8, maxHeight: 150 }} /> : null}
//         <div dangerouslySetInnerHTML={{ __html: left }} />
//       </div>
//       <div style={colStyle}>
//         {rightImage ? <img src={rightImage} alt="" style={{ maxWidth: "100%", marginBottom: 8, maxHeight: 150 }} /> : null}
//         <div dangerouslySetInnerHTML={{ __html: right }} />
//       </div>
//     </div>
//   );
// }











// import React from 'react'

// export default function ColumnsBlock({ node }) {
//   // props: columns (number), leftHtml, rightHtml, leftImage, rightImage
//   const cols = node.props.columns || 2
//   const left = node.props.leftHtml || ''
//   const right = node.props.rightHtml || ''
//   const leftImage = node.props.leftImage || ''
//   const rightImage = node.props.rightImage || ''

//   const containerStyle = {
//     display: 'flex',
//     gap: 12,
//     alignItems: 'flex-start',
//     padding: '8px 0'
//   }

//   const colStyle = { flex: 1, minWidth: 0 }

//   return (
//     <div style={{ padding: '8px 0' }}>
//       <div style={containerStyle}>
//         <div style={colStyle}>
//           {leftImage ? (
//             <img src={leftImage} alt="" style={{ maxWidth: '100%', height: 'auto', borderRadius: 6, marginBottom: 8 }} />
//           ) : null}
//           <div dangerouslySetInnerHTML={{ __html: left }} />
//         </div>

//         {cols > 1 && (
//           <div style={colStyle}>
//             {rightImage ? (
//               <img src={rightImage} alt="" style={{ maxWidth: '100%', height: 'auto', borderRadius: 6, marginBottom: 8 }} />
//             ) : null}
//             <div dangerouslySetInnerHTML={{ __html: right }} />
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }