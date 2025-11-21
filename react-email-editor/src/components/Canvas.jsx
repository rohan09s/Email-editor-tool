// src/components/Canvas.jsx
import React, { useState, useEffect } from "react";
import { useStore } from "../store";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import DraggableBlock from "../drag/DraggableBlock";
import renderHTML from "../renderers/htmlRenderer";

export default function Canvas() {
  const blocks = useStore((s) => s.blocks);
  const reorderTop = useStore((s) => s.reorderTop);
  const moveFromTopToColumn = useStore((s) => s.moveFromTopToColumn);
  const moveFromColumnToTop = useStore((s) => s.moveFromColumnToTop);
  const reorderWithinColumn = useStore((s) => s.reorderWithinColumn);
  const addBlock = useStore((s) => s.addBlock);

  const [previewMode, setPreviewMode] = useState(false);
  const [html, setHtml] = useState("");

  useEffect(() => {
    if (previewMode) {
      setHtml(renderHTML(blocks));
    }
  }, [previewMode, blocks]);

  function handleDragEnd(result) {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    // source/destination droppableIds:
    // 'canvas' or 'col-<colId>-left' or 'col-<colId>-right'
    const srcDroppable = source.droppableId;
    const dstDroppable = destination.droppableId;

    // top-level reorder
    if (srcDroppable === "canvas" && dstDroppable === "canvas") {
      if (source.index !== destination.index) reorderTop(source.index, destination.index);
      return;
    }

    // top -> column
    if (srcDroppable === "canvas" && dstDroppable.startsWith("col-")) {
      const m = dstDroppable.match(/^col-(.+)-(left|right)$/);
      if (!m) return;
      const colId = m[1];
      const side = m[2];
      moveFromTopToColumn(draggableId, colId, side, destination.index);
      return;
    }

    // column -> top
    if (srcDroppable.startsWith("col-") && dstDroppable === "canvas") {
      const m = srcDroppable.match(/^col-(.+)-(left|right)$/);
      if (!m) return;
      const colId = m[1];
      const side = m[2];
      moveFromColumnToTop(colId, side, source.index, destination.index);
      return;
    }

    // column -> same column reorder
    if (srcDroppable.startsWith("col-") && dstDroppable === srcDroppable) {
      const m = srcDroppable.match(/^col-(.+)-(left|right)$/);
      if (!m) return;
      const colId = m[1];
      const side = m[2];
      if (source.index !== destination.index) reorderWithinColumn(colId, side, source.index, destination.index);
      return;
    }

    // column -> other column (move between columns)
    if (srcDroppable.startsWith("col-") && dstDroppable.startsWith("col-") && srcDroppable !== dstDroppable) {
      // implement as: remove from source and insert into destination
      const mSrc = srcDroppable.match(/^col-(.+)-(left|right)$/);
      const mDst = dstDroppable.match(/^col-(.+)-(left|right)$/);
      if (!mSrc || !mDst) return;
      const srcColId = mSrc[1], srcSide = mSrc[2];
      const dstColId = mDst[1], dstSide = mDst[2];

      // easiest approach: move by first moving column->top then top->dest, but we will implement direct:
      // remove from src list and insert into dst list
      // We'll implement via internal state changes using store directly
      const store = useStore.getState();
      const copy = JSON.parse(JSON.stringify(store.blocks));
      let moved = null;
      for (const c of copy) {
        if (c.id === srcColId && c.type === "columns") {
          const list = c[srcSide + "InnerBlocks"] || [];
          moved = list.splice(source.index, 1)[0];
          break;
        }
      }
      if (!moved) return;
      for (const c of copy) {
        if (c.id === dstColId && c.type === "columns") {
          if (!c[dstSide + "InnerBlocks"]) c[dstSide + "InnerBlocks"] = [];
          c[dstSide + "InnerBlocks"].splice(destination.index, 0, moved);
          break;
        }
      }
      // commit copy into store (push history)
      useStore.setState({ blocks: copy, past: [...store.past, clone(store.blocks)], future: [] });
      return;
    }
  }

  // helper for use in inline store mutation above
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  return (
    <div className="canvas-root">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div className="canvas-top">Canvas</div>
        <div>
          <button className="small-btn" onClick={() => setPreviewMode((p) => !p)}>{previewMode ? "Edit Mode" : "Preview"}</button>
        </div>
      </div>

      {!previewMode ? (
        <div className="canvas-area" style={{ minHeight: 360, padding: 12 }}>
          <DragDropContext onDragEnd={handleDragEnd}>
            {/* top-level droppable */}
            <Droppable droppableId="canvas">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef}>
                  {blocks.map((b, idx) => {
                    // For a columns block, we render its visual block and also render droppable zones inside ColumnsBlock itself.
                    return <DraggableBlock key={b.id} block={b} index={idx} />;
                  })}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>

            {/* Also render droppable placeholders for column inner lists directly inside their column render (ColumnsBlock) */}
          </DragDropContext>
        </div>
      ) : (
        <div style={{ minHeight: 360, padding: 12 }}>
          <iframe title="Email Preview" srcDoc={html} style={{ width: "100%", minHeight: 360, border: "1px solid #ddd", borderRadius: 6 }} sandbox="allow-same-origin allow-popups allow-forms" />
        </div>
      )}
    </div>
  );
}







// import React from "react";
// import { useStore } from "../store";
// import DragDropWrapper from "../drag/DragDropWrapper";
// import DraggableBlock from "../drag/DraggableBlock";

// export default function Canvas() {
//   const blocks = useStore((s) => s.blocks);
//   const reorderBlocks = useStore((s) => s.reorderBlocks);

//   const onDragEnd = (result) => {
//     if (!result.destination) return;
//     reorderBlocks(result.source.index, result.destination.index);
//   };

//   return (
//     <div className="canvas-root">
//       <div className="canvas-top">Canvas</div>
//       <div className="canvas-area" style={{ minHeight: 360, padding: 12 }}>
//         <DragDropWrapper onDragEnd={onDragEnd}>
//           {blocks.map((b, idx) => (
//             <DraggableBlock key={b.id} block={b} index={idx} />
//           ))}
//         </DragDropWrapper>
//       </div>
//     </div>
//   );
// }






// import React from "react";
// import { useStore } from "../store";
// import DraggableBlock from "../drag/DraggableBlock";
// import DragDropWrapper from "../drag/DragDropWrapper";

// function Canvas() {
//   const { blocks, reorderBlocks } = useStore();

//   const onDragEnd = (result) => {
//     if (!result.destination) return;
//     reorderBlocks(result.source.index, result.destination.index);
//   };

//   return (
//     <div style={{ width: "100%", padding: "20px", background: "#fafafa" }}>
//       <h3>Email Canvas</h3>

//       <DragDropWrapper blocks={blocks} onDragEnd={onDragEnd}>
//         {blocks.map((block, index) => (
//           <DraggableBlock key={block.id} block={block} index={index} />
//         ))}
//       </DragDropWrapper>
//     </div>
//   );
// }

// export default Canvas;





// import React from 'react'
// import useStore from '../store'
// import EditorBlock from './EditorBlock'

// export default function Canvas() {
//   const template = useStore(state => state.template)

//   return (
//     <div className="canvas-root">
//       <div className="canvas-top">Canvas</div>
//       <div className="canvas-area" style={{ background: template.props.background, padding: template.props.padding }}>
//         <div className="canvas-inner">
//           {(template.children || []).map(child => (
//             <EditorBlock key={child.id} node={child} />
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }