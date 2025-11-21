// src/store.js
import { create } from "zustand";
import { generateId } from "./utils/generateId";
import renderHTML from "./renderers/htmlRenderer";

/**
 * Data model notes:
 * - blocks: array of top-level blocks
 * - column blocks have optional leftInnerBlocks / rightInnerBlocks arrays to contain nested blocks
 *
 * Drag droppableId format:
 * - "canvas" => top-level blocks list
 * - "col-{blockId}-left" => left inner blocks list of column block with id blockId
 * - "col-{blockId}-right" => right inner blocks list
 */

const defaultBlocks = [
  {
    id: generateId("header"),
    type: "header",
    data: { logoText: "ACME", logoUrl: "", logoUploadedImage: "", nav1: "Home", nav2: "Products", nav3: "Contact", align: "left" },
  },
  {
    id: generateId("text"),
    type: "text",
    data: { text: "<h1>Welcome to ACME</h1><p>We build great stuff.</p>", align: "center", fontSize: 20 },
  },
  {
    id: generateId("image"),
    type: "image",
    data: { url: "https://via.placeholder.com/600x200", alt: "" },
  },
  {
    id: generateId("columns"),
    type: "columns",
    data: {
      columns: 2,
      leftHtml: "<h3>Feature A</h3><p>Short description of Feature A.</p>",
      rightHtml: "<h3>Feature B</h3><p>Short description of Feature B.</p>",
      leftImage: "",
      rightImage: "",
      leftUploadedImage: "",
      rightUploadedImage: ""
    },
    leftInnerBlocks: [],
    rightInnerBlocks: []
  },
  {
    id: generateId("button"),
    type: "button",
    data: { label: "Learn more", href: "#", padding: "12px 20px", background: "#2563eb", color: "#ffffff" },
  },
  {
    id: generateId("social"),
    type: "social",
    data: { platforms: [{ name: "facebook", href: "#", iconDataUrl: "" }, { name: "twitter", href: "#", iconDataUrl: "" }] },
  },
  {
    id: generateId("footer"),
    type: "footer",
    data: { text: "<strong>ACME Inc.</strong> — 123 Main St, City", small: "You received this email because you signed up.", align: "center" },
  },
];

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function findBlockAndParent(blocks, id) {
  // search top-level
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].id === id) {
      return { parent: null, list: blocks, index: i, block: blocks[i] };
    }
    const b = blocks[i];
    if (b.type === "columns") {
      const left = b.leftInnerBlocks || [];
      for (let j = 0; j < left.length; j++) if (left[j].id === id) return { parent: b, list: left, index: j, side: "left", block: left[j] };
      const right = b.rightInnerBlocks || [];
      for (let j = 0; j < right.length; j++) if (right[j].id === id) return { parent: b, list: right, index: j, side: "right", block: right[j] };
    }
  }
  return null;
}

export const useStore = create((set, get) => ({
  blocks: clone(defaultBlocks),
  selectedId: null,

  // history
  past: [],
  future: [],

  // internal history push
  _pushHistory() {
    const snapshot = clone(get().blocks);
    set((s) => ({ past: [...s.past, snapshot], future: [] }));
  },

  // selection
  select(id) {
    set({ selectedId: id });
  },

  // add block - optionally to a parent droppableId (e.g. "canvas" or "col-<id>-left")
  addBlock(type, targetDroppableId = "canvas", index = undefined) {
    const newBlock = {
      id: generateId(type),
      type,
      data:
        type === "text"
          ? { text: "<p>New text</p>", align: "left", fontSize: 16 }
          : type === "image"
          ? { url: "https://via.placeholder.com/600x200", alt: "" }
          : type === "button"
          ? { label: "Click", href: "#", background: "#2563eb", color: "#fff", padding: "10px 14px" }
          : type === "header"
          ? { logoText: "Company", logoUrl: "", logoUploadedImage: "", nav1: "Home", nav2: "About", nav3: "Contact", align: "left" }
          : type === "columns"
          ? { columns: 2, leftHtml: "<p>Left</p>", rightHtml: "<p>Right</p>", leftImage: "", rightImage: "", leftUploadedImage: "", rightUploadedImage: "" }
          : type === "footer"
          ? { text: "<p>Footer</p>", small: "", align: "center" }
          : { platforms: [{ name: "website", href: "#", iconDataUrl: "" }] },
    };

    set((state) => {
      const copy = clone(state.blocks);
      // push history
      const updateState = () => {
        // default: top-level push
        if (targetDroppableId === "canvas") {
          if (typeof index === "number") copy.splice(index, 0, newBlock);
          else copy.push(newBlock);
        } else {
          // target format: col-<id>-left or col-<id>-right
          const m = targetDroppableId.match(/^col-(.+)-(left|right)$/);
          if (m) {
            const colId = m[1];
            const side = m[2];
            const col = copy.find((c) => c.id === colId && c.type === "columns");
            if (col) {
              if (!col[side + "InnerBlocks"]) col[side + "InnerBlocks"] = [];
              if (typeof index === "number") col[side + "InnerBlocks"].splice(index, 0, newBlock);
              else col[side + "InnerBlocks"].push(newBlock);
            } else {
              copy.push(newBlock);
            }
          } else {
            copy.push(newBlock);
          }
        }
        return copy;
      };

      const newBlocks = updateState();
      return { blocks: newBlocks, selectedId: newBlock.id, past: [...state.past, clone(state.blocks)], future: [] };
    });
  },

  updateBlock(id, partialData) {
    set((state) => {
      const copy = clone(state.blocks);
      // find and merge
      const found = findBlockAndParent(copy, id);
      if (!found) return {};
      found.list[found.index].data = { ...found.list[found.index].data, ...partialData };
      return { blocks: copy, past: [...state.past, clone(state.blocks)], future: [] };
    });
  },

  // delete block anywhere
  deleteBlock(id) {
    set((state) => {
      const copy = clone(state.blocks);
      // try top-level
      let removed = false;
      const topIdx = copy.findIndex((b) => b.id === id);
      if (topIdx !== -1) {
        copy.splice(topIdx, 1);
        removed = true;
      } else {
        // try columns inner arrays
        for (const b of copy) {
          if (b.type === "columns") {
            if (b.leftInnerBlocks) {
              const li = b.leftInnerBlocks.findIndex((x) => x.id === id);
              if (li !== -1) {
                b.leftInnerBlocks.splice(li, 1);
                removed = true;
                break;
              }
            }
            if (b.rightInnerBlocks) {
              const ri = b.rightInnerBlocks.findIndex((x) => x.id === id);
              if (ri !== -1) {
                b.rightInnerBlocks.splice(ri, 1);
                removed = true;
                break;
              }
            }
          }
        }
      }
      if (!removed) return {};
      return { blocks: copy, selectedId: state.selectedId === id ? null : state.selectedId, past: [...state.past, clone(state.blocks)], future: [] };
    });
  },

  // reorder within same list (top-level only)
  reorderTop(fromIndex, toIndex) {
    set((state) => {
      const copy = clone(state.blocks);
      const [moved] = copy.splice(fromIndex, 1);
      copy.splice(toIndex, 0, moved);
      return { blocks: copy, past: [...state.past, clone(state.blocks)], future: [] };
    });
  },

  // helpers for moving between lists (canvas <-> columns)
  moveFromTopToColumn(blockId, destColId, side, destIndex) {
    set((state) => {
      const copy = clone(state.blocks);
      const topIndex = copy.findIndex((b) => b.id === blockId);
      if (topIndex === -1) return {};
      const [moved] = copy.splice(topIndex, 1);
      const col = copy.find((c) => c.id === destColId && c.type === "columns");
      if (!col) {
        copy.splice(destIndex || copy.length, 0, moved); // fallback: push back
      } else {
        if (!col[side + "InnerBlocks"]) col[side + "InnerBlocks"] = [];
        if (typeof destIndex === "number") col[side + "InnerBlocks"].splice(destIndex, 0, moved);
        else col[side + "InnerBlocks"].push(moved);
      }
      return { blocks: copy, past: [...state.past, clone(state.blocks)], future: [] };
    });
  },

  moveFromColumnToTop(colId, side, fromIndex, destTopIndex) {
    set((state) => {
      const copy = clone(state.blocks);
      const col = copy.find((c) => c.id === colId && c.type === "columns");
      if (!col) return {};
      const list = col[side + "InnerBlocks"] || [];
      if (fromIndex < 0 || fromIndex >= list.length) return {};
      const [moved] = list.splice(fromIndex, 1);
      if (typeof destTopIndex === "number") copy.splice(destTopIndex, 0, moved);
      else copy.push(moved);
      return { blocks: copy, past: [...state.past, clone(state.blocks)], future: [] };
    });
  },

  reorderWithinColumn(colId, side, fromIndex, toIndex) {
    set((state) => {
      const copy = clone(state.blocks);
      const col = copy.find((c) => c.id === colId && c.type === "columns");
      if (!col) return {};
      const list = col[side + "InnerBlocks"] || [];
      const [moved] = list.splice(fromIndex, 1);
      list.splice(toIndex, 0, moved);
      return { blocks: copy, past: [...state.past, clone(state.blocks)], future: [] };
    });
  },

  // undo/redo
  undo() {
    set((state) => {
      if (!state.past || state.past.length === 0) return {};
      const previous = state.past[state.past.length - 1];
      const newPast = state.past.slice(0, -1);
      const newFuture = [clone(state.blocks), ...state.future];
      return { blocks: clone(previous), past: newPast, future: newFuture, selectedId: null };
    });
  },

  redo() {
    set((state) => {
      if (!state.future || state.future.length === 0) return {};
      const next = state.future[0];
      const newFuture = state.future.slice(1);
      const newPast = [...state.past, clone(state.blocks)];
      return { blocks: clone(next), past: newPast, future: newFuture, selectedId: null };
    });
  },

  // save/load
  saveToLocal(name = "draft") {
    try {
      localStorage.setItem(`email_template_${name}`, JSON.stringify(get().blocks));
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  loadFromLocal(name = "draft") {
    try {
      const raw = localStorage.getItem(`email_template_${name}`);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      set((s) => ({ blocks: parsed, past: [...s.past, clone(s.blocks)], future: [], selectedId: null }));
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  clearHistory() {
    set({ past: [], future: [] });
  },

  exportHTML() {
    return renderHTML(get().blocks);
  },
}));





// import { create } from "zustand";
// import { generateId } from "./utils/generateId";
// import renderHTML from "./renderers/htmlRenderer";

// export const useStore = create((set, get) => ({
//   blocks: [
//     {
//       id: generateId("header"),
//       type: "header",
//       data: { logoText: "ABC SPORTS", logoUrl: "", nav1: "Home", nav2: "Products", nav3: "Contact", align: "left" },
//     },
//     {
//       id: generateId("text"),
//       type: "text",
//       data: { text: "<h1>Welcome to ABC Sports</h1><p>We build great stuff.</p>", align: "center", fontSize: 20 },
//     },
//     {
//       id: generateId("image"),
//       type: "image",
//       data: { url: "https://via.placeholder.com/600x200", alt: "Hero image" },
//     },
//     {
//       id: generateId("columns"),
//       type: "columns",
//       data: {
//         columns: 2,
//         leftHtml: "<h3>Feature A</h3><p>Short description of Feature A.</p>",
//         rightHtml: "<h3>Feature B</h3><p>Short description of Feature B.</p>",
//         leftImage: "",
//         rightImage: "",
//       },
//     },
//     {
//       id: generateId("button"),
//       type: "button",
//       data: { label: "Learn more", href: "#", padding: "12px 20px", background: "#2563eb", color: "#ffffff" },
//     },
//     {
//       id: generateId("social"),
//       type: "social",
//       data: { platforms: [{ name: "facebook", href: "#" }, { name: "twitter", href: "#" }, { name: "linkedin", href: "#" }] },
//     },
//     {
//       id: generateId("footer"),
//       type: "footer",
//       data: { text: "<strong>ABC Sports Inc.</strong> — 123 Main St, City", small: "You received this email because you signed up.", align: "center" },
//     },
//   ],

//   selectedId: null,

//   select(id) {
//     set({ selectedId: id });
//   },

//   addBlock(type) {
//     const newBlock = {
//       id: generateId(type),
//       type,
//       data:
//         type === "text"
//           ? { text: "<p>New text</p>", align: "left", fontSize: 16 }
//           : type === "image"
//           ? { url: "https://via.placeholder.com/600x200", alt: "" }
//           : type === "button"
//           ? { label: "Click", href: "#", background: "#2563eb", color: "#fff", padding: "10px 14px" }
//           : type === "header"
//           ? { logoText: "Company", logoUrl: "", nav1: "Home", nav2: "About", nav3: "Contact", align: "left" }
//           : type === "columns"
//           ? { columns: 2, leftHtml: "<p>Left</p>", rightHtml: "<p>Right</p>", leftImage: "", rightImage: "" }
//           : type === "footer"
//           ? { text: "<p>Footer</p>", small: "", align: "center" }
//           : { platforms: [{ name: "website", href: "#" }] },
//     };
//     set((s) => ({ blocks: [...s.blocks, newBlock], selectedId: newBlock.id }));
//   },

//   updateBlock(id, newData) {
//     set((s) => ({ blocks: s.blocks.map((b) => (b.id === id ? { ...b, data: { ...b.data, ...newData } } : b)) }));
//   },

//   deleteBlock(id) {
//     set((s) => ({
//       blocks: s.blocks.filter((b) => b.id !== id),
//       selectedId: s.selectedId === id ? null : s.selectedId,
//     }));
//   },

//   reorderBlocks(fromIndex, toIndex) {
//     set((s) => {
//       const updated = Array.from(s.blocks);
//       const [moved] = updated.splice(fromIndex, 1);
//       updated.splice(toIndex, 0, moved);
//       return { blocks: updated };
//     });
//   },

//   exportHTML() {
//     // renderHTML expects array of blocks
//     return renderHTML(get().blocks);
//   },
// }));







// import { create } from "zustand";
// import { generateId } from "./utils/generateId";

// export const useStore = create((set) => ({
//   blocks: [
//     { id: generateId(), type: "header", data: { logo: "", title: "Welcome!" } },
//     { id: generateId(), type: "text", data: { text: "This is your default email template." } },
//     { id: generateId(), type: "image", data: { url: "https://via.placeholder.com/600x200" } },
//     { id: generateId(), type: "button", data: { label: "Click Me", href: "#" } },
//     { id: generateId(), type: "footer", data: { text: "© 2025 Company Name" } }
//   ],

//   addBlock: (type) =>
//     set((state) => ({
//       blocks: [...state.blocks, { id: generateId(), type, data: {} }],
//     })),

//   updateBlock: (id, newData) =>
//     set((state) => ({
//       blocks: state.blocks.map((b) =>
//         b.id === id ? { ...b, data: { ...b.data, ...newData } } : b
//       ),
//     })),

//   deleteBlock: (id) =>
//     set((state) => ({
//       blocks: state.blocks.filter((b) => b.id !== id),
//     })),

//   reorderBlocks: (from, to) =>
//     set((state) => {
//       const updated = Array.from(state.blocks);
//       const [moved] = updated.splice(from, 1);
//       updated.splice(to, 0, moved);
//       return { blocks: updated };
//     }),
// }));










// import { create } from "zustand";
// import { generateId } from "./utils/generateId";

// export const useStore = create((set) => ({
//   blocks: [],

//   addBlock: (type) =>
//     set((state) => ({
//       blocks: [...state.blocks, { id: generateId(), type, data: {} }],
//     })),

//   updateBlock: (id, newData) =>
//     set((state) => ({
//       blocks: state.blocks.map((b) =>
//         b.id === id ? { ...b, data: { ...b.data, ...newData } } : b
//       ),
//     })),

//   deleteBlock: (id) =>
//     set((state) => ({
//       blocks: state.blocks.filter((b) => b.id !== id),
//     })),

//   reorderBlocks: (from, to) =>
//     set((state) => {
//       const updated = Array.from(state.blocks);
//       const [moved] = updated.splice(from, 1);
//       updated.splice(to, 0, moved);
//       return { blocks: updated };
//     }),
// }));








// import { create } from 'zustand'
// import { generateId } from './utils/generateId'
// import { renderHTML } from './renderers/htmlRenderer'

// const defaultTemplate = {
//   id: 'root',
//   type: 'container',
//   props: { background: '#ffffff', padding: 20 },
//   children: [
//     {
//       id: generateId('header'),
//       type: 'header',
//       props: { logoText: 'ACME', logoUrl: '', nav1: 'Home', nav2: 'Products', nav3: 'Contact', align: 'left' }
//     },
//     {
//       id: generateId('text'),
//       type: 'text',
//       props: { text: '<h1>Welcome to ACME</h1><p>We build great stuff.</p>', align: 'center', fontSize: 20 }
//     },
//     {
//       id: generateId('image'),
//       type: 'image',
//       props: { src: 'https://via.placeholder.com/600x200', alt: 'Hero image' }
//     },
//     {
//       id: generateId('columns'),
//       type: 'columns',
//       props: {
//         columns: 2,
//         leftHtml: '<h3>Feature A</h3><p>Short description of Feature A.</p>',
//         rightHtml: '<h3>Feature B</h3><p>Short description of Feature B.</p>',
//         leftImage: '',
//         rightImage: ''
//       }
//     },
//     {
//       id: generateId('button'),
//       type: 'button',
//       props: { label: 'Learn more', href: '#', padding: '12px 20px', background: '#2563eb', color: '#ffffff' }
//     },
//     {
//       id: generateId('social'),
//       type: 'social',
//       props: { platforms: [{ name: 'facebook', href: '#' }, { name: 'twitter', href: '#' }, { name: 'linkedin', href: '#' }] }
//     },
//     {
//       id: generateId('footer'),
//       type: 'footer',
//       props: { text: '<strong>ACME Inc.</strong> — 123 Main St, City', small: 'You received this email because you signed up.', align: 'center' }
//     }
//   ]
// }

// function traverse(node, fn) {
//   fn(node)
//   if (node.children) node.children.forEach(child => traverse(child, fn))
// }

// function findNodeById(root, id) {
//   let found = null
//   traverse(root, n => { if (n.id === id) found = n })
//   return found
// }

// function removeNodeById(root, id) {
//   if (!root.children) return false
//   const idx = root.children.findIndex(c => c.id === id)
//   if (idx !== -1) { root.children.splice(idx, 1); return true }
//   for (const child of root.children) {
//     const removed = removeNodeById(child, id)
//     if (removed) return true
//   }
//   return false
// }

// const useStore = create((set, get) => ({
//   template: JSON.parse(JSON.stringify(defaultTemplate)),
//   selectedId: null,

//   reset() {
//     set({ template: JSON.parse(JSON.stringify(defaultTemplate)), selectedId: null })
//   },

//   select(id) { set({ selectedId: id }) },

//   addBlock(parentId, block) {
//     set(state => {
//       const clone = JSON.parse(JSON.stringify(state.template))
//       const parent = findNodeById(clone, parentId) || clone
//       parent.children = parent.children || []
//       parent.children.push(block)
//       return { template: clone }
//     })
//   },

//   updateBlock(id, props) {
//     set(state => {
//       const clone = JSON.parse(JSON.stringify(state.template))
//       const node = findNodeById(clone, id)
//       if (node) node.props = { ...node.props, ...props }
//       return { template: clone }
//     })
//   },

//   deleteBlock(id) {
//     set(state => {
//       const clone = JSON.parse(JSON.stringify(state.template))
//       removeNodeById(clone, id)
//       return { template: clone, selectedId: state.selectedId === id ? null : state.selectedId }
//     })
//   },

//   exportHTML() {
//     return renderHTML(get().template)
//   }
// }))

// export default useStore









// import { create } from 'zustand'
// import { generateId } from './utils/generateId'
// import { renderHTML } from './renderers/htmlRenderer'

// const defaultTemplate = {
//   id: 'root',
//   type: 'container',
//   props: { background: '#ffffff', padding: 20 },
//   children: [
//     {
//       id: generateId('text'),
//       type: 'text',
//       props: { text: 'Welcome to your email!', align: 'center', fontSize: 20 }
//     },
//     {
//       id: generateId('image'),
//       type: 'image',
//       props: { src: 'https://via.placeholder.com/600x200', alt: 'Hero image' }
//     },
//     {
//       id: generateId('button'),
//       type: 'button',
//       props: { label: 'Learn more', href: '#', padding: '12px 20px', background: '#2563eb', color: '#ffffff' }
//     }
//   ]
// }

// function traverse(node, fn) {
//   fn(node)
//   if (node.children) node.children.forEach(child => traverse(child, fn))
// }

// function findNodeById(root, id) {
//   let found = null
//   traverse(root, n => { if (n.id === id) found = n })
//   return found
// }

// function removeNodeById(root, id) {
//   if (!root.children) return false
//   const idx = root.children.findIndex(c => c.id === id)
//   if (idx !== -1) { root.children.splice(idx, 1); return true }
//   for (const child of root.children) {
//     const removed = removeNodeById(child, id)
//     if (removed) return true
//   }
//   return false
// }

// const useStore = create((set, get) => ({
//   template: JSON.parse(JSON.stringify(defaultTemplate)),
//   selectedId: null,

//   reset() {
//     set({ template: JSON.parse(JSON.stringify(defaultTemplate)), selectedId: null })
//   },

//   select(id) { set({ selectedId: id }) },

//   addBlock(parentId, block) {
//     set(state => {
//       const clone = JSON.parse(JSON.stringify(state.template))
//       const parent = findNodeById(clone, parentId) || clone
//       parent.children = parent.children || []
//       parent.children.push(block)
//       return { template: clone }
//     })
//   },

//   updateBlock(id, props) {
//     set(state => {
//       const clone = JSON.parse(JSON.stringify(state.template))
//       const node = findNodeById(clone, id)
//       if (node) node.props = { ...node.props, ...props }
//       return { template: clone }
//     })
//   },

//   deleteBlock(id) {
//     set(state => {
//       const clone = JSON.parse(JSON.stringify(state.template))
//       removeNodeById(clone, id)
//       return { template: clone, selectedId: state.selectedId === id ? null : state.selectedId }
//     })
//   },

//   exportHTML() {
//     return renderHTML(get().template)
//   }
// }))

// export default useStore