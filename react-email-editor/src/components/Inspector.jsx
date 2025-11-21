// src/components/Inspector.jsx
import React, { useRef, useState } from "react";
import { useStore } from "../store";
import { resizeAndCompressImage } from "../utils/imageUtils";

export default function Inspector() {
  const selectedId = useStore((s) => s.selectedId);
  const blocks = useStore((s) => s.blocks);
  const updateBlock = useStore((s) => s.updateBlock);
  const addBlock = useStore((s) => s.addBlock);
  const deleteBlock = useStore((s) => s.deleteBlock);

  const block = (() => {
    if (!selectedId) return null;
    // find block anywhere (top-level or nested)
    const flat = (arr) => {
      for (const b of arr) {
        if (b.id === selectedId) return b;
        if (b.type === "columns") {
          const left = b.leftInnerBlocks || [];
          for (const lb of left) if (lb.id === selectedId) return lb;
          const right = b.rightInnerBlocks || [];
          for (const rb of right) if (rb.id === selectedId) return rb;
        }
      }
      return arr.find((x) => x.id === selectedId) || null;
    };
    return flat(blocks);
  })();

  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  if (!block) {
    return (
      <div>
        <h3>Inspector</h3>
        <div className="card">
          <div style={{ color: "#6b7280" }}>Select a block to edit its properties</div>
        </div>
      </div>
    );
  }

  function onChange(key, val) {
    updateBlock(block.id, { [key]: val });
  }

  async function handleImageUpload(e, targetKey, opts = {}) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }
    setUploading(true);
    try {
      const keepPNG = !!opts.keepPNG;
      const maxWidth = opts.maxWidth || 1200;
      const quality = typeof opts.quality === "number" ? opts.quality : 0.8;
      const dataUrl = await resizeAndCompressImage(file, { maxWidth, quality, keepPNG });
      updateBlock(block.id, { [targetKey]: dataUrl });
    } catch (err) {
      console.error(err);
      alert("Failed to process image");
    } finally {
      setUploading(false);
      // reset file input so same file can be uploaded again
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  // social helper functions
  function updatePlatform(platformIndex, key, value) {
    const platforms = (block.data.platforms || []).slice();
    platforms[platformIndex] = { ...platforms[platformIndex], [key]: value };
    updateBlock(block.id, { platforms });
  }
  async function handlePlatformIconUpload(e, i) {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      if (f.type === "image/svg+xml") {
        const txt = await f.text();
        const svgDataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(txt)}`;
        updatePlatform(i, "iconDataUrl", svgDataUrl);
      } else {
        const dataUrl = await resizeAndCompressImage(f, { maxWidth: 200, quality: 0.8, keepPNG: true });
        updatePlatform(i, "iconDataUrl", dataUrl);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to process icon");
    }
  }

  function addSocialPlatform() {
    const platforms = (block.data.platforms || []).slice();
    platforms.push({ name: "website", href: "#", iconDataUrl: "" });
    updateBlock(block.id, { platforms });
  }

  function removeSocialPlatform(i) {
    const platforms = (block.data.platforms || []).slice();
    platforms.splice(i, 1);
    updateBlock(block.id, { platforms });
  }

  // For adding nested blocks into columns easily (Inspector "Add block to selected column")
  function addNestedToColumn(targetDroppableId, type) {
    addBlock(type, targetDroppableId);
  }

  return (
    <div>
      <h3>Inspector</h3>

      <div className="card">
        <h4>General</h4>
        <div className="label">Type</div>
        <div style={{ fontWeight: 600, marginTop: 6 }}>{block.type}</div>
        <div className="label">ID</div>
        <div style={{ color: "#6b7280", fontSize: 13 }}>{block.id}</div>
      </div>

      {block.type === "text" && (
        <div className="card">
          <h4>Typography</h4>
          <div className="label">Text (HTML allowed)</div>
          <textarea className="input" value={block.data.text || ""} onChange={(e) => onChange("text", e.target.value)} style={{ minHeight: 140 }} />
          <div className="label">Alignment</div>
          <select className="input" value={block.data.align || "left"} onChange={(e) => onChange("align", e.target.value)}>
            <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option>
          </select>
          <div className="label">Font size (px)</div>
          <input className="input" type="number" value={block.data.fontSize || 16} onChange={(e) => onChange("fontSize", Number(e.target.value))} />
        </div>
      )}

      {block.type === "image" && (
        <div className="card">
          <h4>Image</h4>

          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleImageUpload(e, "url", { maxWidth: 1200, quality: 0.8 })} />
            <button className="small-btn" onClick={() => fileRef.current?.click()}>{uploading ? "Processing..." : "Upload Image"}</button>
            <button className="small-btn" onClick={() => { navigator.clipboard?.writeText(block.data.url || ""); alert("Copied image URL") }}>Copy URL</button>
            <button className="small-btn" onClick={() => updateBlock(block.id, { url: "", alt: "" })} style={{ background: "#fee2e2" }}>Remove</button>
          </div>

          <div className="label">Image URL</div>
          <input className="input" value={block.data.url || ""} onChange={(e) => onChange("url", e.target.value)} placeholder="https://example.com/image.jpg (or paste base64)" />
          <div className="label">Alt text</div>
          <input className="input" value={block.data.alt || ""} onChange={(e) => onChange("alt", e.target.value)} />

          <div style={{ marginTop: 12 }}>
            <div className="label">Preview</div>
            <div style={{ marginTop: 8 }}>
              {block.data.url ? <img src={block.data.url} alt={block.data.alt || ""} style={{ maxWidth: "100%", borderRadius: 6 }} /> : <div style={{ padding: 12, border: "1px dashed #e6eef7", borderRadius: 6, color: "#6b7280" }}>No image selected</div>}
            </div>
          </div>
        </div>
      )}

      {block.type === "header" && (
        <div className="card">
          <h4>Header</h4>

          <div className="label">Logo Image</div>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleImageUpload(e, "logoUploadedImage", { maxWidth: 600, quality: 0.9, keepPNG: true })} />
            <button className="small-btn" onClick={() => fileRef.current?.click()}>{uploading ? "Processing..." : "Upload Logo"}</button>
            <button className="small-btn" onClick={() => updateBlock(block.id, { logoUploadedImage: "", logoUrl: "" })} style={{ background: "#fee2e2" }}>Remove</button>
          </div>

          <div className="label">Logo URL</div>
          <input className="input" value={block.data.logoUrl || ""} onChange={(e) => onChange("logoUrl", e.target.value)} placeholder="https://example.com/logo.png" />

          <div className="label">Preview</div>
          <div style={{ marginTop: 8 }}>
            {block.data.logoUploadedImage || block.data.logoUrl ? <img src={block.data.logoUploadedImage || block.data.logoUrl} alt="logo" style={{ maxWidth: 200 }} /> : <div style={{ padding: 8, border: "1px dashed #e6eef7" }}>No logo</div>}
          </div>

          <div className="label">Logo Text</div>
          <input className="input" value={block.data.logoText || ""} onChange={(e) => onChange("logoText", e.target.value)} />

          <div className="label">Nav 1</div>
          <input className="input" value={block.data.nav1 || ""} onChange={(e) => onChange("nav1", e.target.value)} />
          <div className="label">Nav 2</div>
          <input className="input" value={block.data.nav2 || ""} onChange={(e) => onChange("nav2", e.target.value)} />
          <div className="label">Nav 3</div>
          <input className="input" value={block.data.nav3 || ""} onChange={(e) => onChange("nav3", e.target.value)} />

          <div className="label">Alignment</div>
          <select className="input" value={block.data.align || "left"} onChange={(e) => onChange("align", e.target.value)}>
            <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option>
          </select>
        </div>
      )}

      {block.type === "columns" && (
        <div className="card">
          <h4>Columns</h4>

          <div className="label">Columns</div>
          <select className="input" value={block.data.columns || 2} onChange={(e) => onChange("columns", Number(e.target.value))}>
            <option value={1}>1</option><option value={2}>2</option>
          </select>

          <hr />

          <h4>Left Column</h4>
          <div className="label">Left HTML</div>
          <textarea className="input" value={block.data.leftHtml || ""} onChange={(e) => onChange("leftHtml", e.target.value)} style={{ minHeight: 80 }} />
          <div className="label">Left Image URL</div>
          <input className="input" value={block.data.leftImage || ""} onChange={(e) => onChange("leftImage", e.target.value)} />

          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleImageUpload(e, "leftUploadedImage", { maxWidth: 800, quality: 0.8 })} />
            <button className="small-btn" onClick={() => fileRef.current?.click()}>{uploading ? "Processing..." : "Upload Left Image"}</button>
            <button className="small-btn" onClick={() => updateBlock(block.id, { leftUploadedImage: "", leftImage: "" })} style={{ background: "#fee2e2" }}>Remove</button>
            <button className="small-btn" onClick={() => addNestedToColumn(`col-${block.id}-left`, "image")}>Add Image Block to Left Column</button>
            <button className="small-btn" onClick={() => addNestedToColumn(`col-${block.id}-left`, "text")}>Add Text Block to Left Column</button>
          </div>

          <div style={{ marginTop: 8 }}>
            {block.data.leftUploadedImage || block.data.leftImage ? <img src={block.data.leftUploadedImage || block.data.leftImage} style={{ maxWidth: "100%", marginTop: 8 }} /> : null}
          </div>

          {(block.data.columns || 2) > 1 && (
            <>
              <h4 style={{ marginTop: 12 }}>Right Column</h4>
              <div className="label">Right HTML</div>
              <textarea className="input" value={block.data.rightHtml || ""} onChange={(e) => onChange("rightHtml", e.target.value)} style={{ minHeight: 80 }} />
              <div className="label">Right Image URL</div>
              <input className="input" value={block.data.rightImage || ""} onChange={(e) => onChange("rightImage", e.target.value)} />

              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleImageUpload(e, "rightUploadedImage", { maxWidth: 800, quality: 0.8 })} />
                <button className="small-btn" onClick={() => fileRef.current?.click()}>{uploading ? "Processing..." : "Upload Right Image"}</button>
                <button className="small-btn" onClick={() => updateBlock(block.id, { rightUploadedImage: "", rightImage: "" })} style={{ background: "#fee2e2" }}>Remove</button>
                <button className="small-btn" onClick={() => addNestedToColumn(`col-${block.id}-right`, "image")}>Add Image Block to Right Column</button>
                <button className="small-btn" onClick={() => addNestedToColumn(`col-${block.id}-right`, "text")}>Add Text Block to Right Column</button>
              </div>

              <div style={{ marginTop: 8 }}>
                {block.data.rightUploadedImage || block.data.rightImage ? <img src={block.data.rightUploadedImage || block.data.rightImage} style={{ maxWidth: "100%", marginTop: 8 }} /> : null}
              </div>
            </>
          )}
        </div>
      )}

      {block.type === "social" && (
        <div className="card">
          <h4>Social</h4>
          {(block.data.platforms || []).map((p, i) => (
            <div key={i} style={{ border: "1px solid #f1f5f9", padding: 8, borderRadius: 6, marginBottom: 8 }}>
              <div className="label">Platform</div>
              <select className="input" value={p.name} onChange={(e) => updatePlatform(i, "name", e.target.value)}>
                <option value="facebook">Facebook</option>
                <option value="twitter">Twitter</option>
                <option value="instagram">Instagram</option>
                <option value="linkedin">LinkedIn</option>
                <option value="website">Website</option>
              </select>
              <div className="label">URL</div>
              <input className="input" value={p.href} onChange={(e) => updatePlatform(i, "href", e.target.value)} />

              <div style={{ marginTop: 8 }}>
                <div className="label">Upload Icon (SVG/PNG)</div>
                <input type="file" accept="image/*,image/svg+xml" onChange={(e) => handlePlatformIconUpload(e, i)} />
                <div style={{ marginTop: 8 }}>
                  {p.iconDataUrl ? <img src={p.iconDataUrl} alt={p.name} style={{ width: 36, height: 36 }} /> : <div style={{ color: "#6b7280" }}>No custom icon</div>}
                </div>
              </div>

              <div style={{ marginTop: 8 }}>
                <button className="small-btn" onClick={() => removeSocialPlatform(i)}>Remove</button>
              </div>
            </div>
          ))}
          <div>
            <button className="small-btn" onClick={addSocialPlatform}>Add platform</button>
          </div>
        </div>
      )}

      {block.type === "button" && (
        <div className="card">
          <h4>Button</h4>
          <div className="label">Label</div>
          <input className="input" value={block.data.label || ""} onChange={(e) => onChange("label", e.target.value)} />
          <div className="label">URL</div>
          <input className="input" value={block.data.href || ""} onChange={(e) => onChange("href", e.target.value)} />
          <div className="label">Background</div>
          <input className="input" value={block.data.background || ""} onChange={(e) => onChange("background", e.target.value)} />
          <div className="label">Text color</div>
          <input className="input" value={block.data.color || ""} onChange={(e) => onChange("color", e.target.value)} />
          <div className="label">Padding</div>
          <input className="input" value={block.data.padding || ""} onChange={(e) => onChange("padding", e.target.value)} />
        </div>
      )}

      {block.type === "footer" && (
        <div className="card">
          <h4>Footer</h4>
          <div className="label">Footer HTML</div>
          <textarea className="input" value={block.data.text || ""} onChange={(e) => onChange("text", e.target.value)} style={{ minHeight: 80 }} />
          <div className="label">Small text</div>
          <input className="input" value={block.data.small || ""} onChange={(e) => onChange("small", e.target.value)} />
          <div className="label">Alignment</div>
          <select className="input" value={block.data.align || "center"} onChange={(e) => onChange("align", e.target.value)}>
            <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option>
          </select>
        </div>
      )}

      <div className="card">
        <h4>Actions</h4>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="small-btn" onClick={() => deleteBlock(block.id)} style={{ background: "#fee2e2" }}>Delete</button>
        </div>
      </div>
    </div>
  );
}









// import React, { useRef, useState } from "react";
// import { useStore } from "../store";

// export default function Inspector() {
//   const selectedId = useStore((s) => s.selectedId);
//   const blocks = useStore((s) => s.blocks);
//   const updateBlock = useStore((s) => s.updateBlock);
//   const deleteBlock = useStore((s) => s.deleteBlock);

//   const block = blocks.find((b) => b.id === selectedId);

//   // local state for upload progress / preview while reading file
//   const [uploading, setUploading] = useState(false);
//   const fileInputRef = useRef(null);

//   if (!block) {
//     return (
//       <div>
//         <h3>Inspector</h3>
//         <div className="card">
//           <div style={{ color: "#6b7280" }}>Select a block to edit its properties</div>
//         </div>
//       </div>
//     );
//   }

//   function onChange(key, val) {
//     updateBlock(block.id, { [key]: val });
//   }

//   // Image helpers
//   function handleFileSelect(e) {
//     const file = e.target.files && e.target.files[0];
//     if (!file) return;

//     // Only allow images
//     if (!file.type.startsWith("image/")) {
//       alert("Please select an image file.");
//       return;
//     }

//     const reader = new FileReader();
//     setUploading(true);

//     reader.onload = () => {
//       const dataUrl = reader.result;
//       // store into data.url
//       updateBlock(block.id, { url: dataUrl });
//       setUploading(false);
//     };

//     reader.onerror = () => {
//       setUploading(false);
//       alert("Failed to read file.");
//     };

//     reader.readAsDataURL(file);
//   }

//   function triggerFileInput() {
//     if (fileInputRef.current) fileInputRef.current.click();
//   }

//   function removeImage() {
//     // clear url and alt
//     updateBlock(block.id, { url: "", alt: "" });
//   }

//   // social helpers (unchanged)
//   function updatePlatform(i, key, val) {
//     const platforms = (block.data.platforms || []).slice();
//     platforms[i] = { ...platforms[i], [key]: val };
//     updateBlock(block.id, { platforms });
//   }
//   function addPlatform() {
//     updateBlock(block.id, { platforms: [...(block.data.platforms || []), { name: "website", href: "#" }] });
//   }
//   function removePlatform(i) {
//     const platforms = (block.data.platforms || []).slice();
//     platforms.splice(i, 1);
//     updateBlock(block.id, { platforms });
//   }

//   return (
//     <div>
//       <h3>Inspector</h3>

//       {/* General card */}
//       <div className="card">
//         <h4>General</h4>
//         <div style={{ marginTop: 8 }}>
//           <div className="label">Type</div>
//           <div style={{ fontWeight: 600, marginTop: 6 }}>{block.type}</div>

//           <div className="label" style={{ marginTop: 8 }}>
//             ID
//           </div>
//           <div style={{ color: "#6b7280", fontSize: 13 }}>{block.id}</div>
//         </div>
//       </div>

//       {/* Text block card */}
//       {block.type === "text" && (
//         <div className="card">
//           <h4>Typography</h4>
//           <div className="label">Text (HTML allowed)</div>
//           <textarea
//             className="input"
//             value={block.data.text || ""}
//             onChange={(e) => onChange("text", e.target.value)}
//             style={{ minHeight: 140 }}
//           />
//           <div className="label">Alignment</div>
//           <select className="input" value={block.data.align || "left"} onChange={(e) => onChange("align", e.target.value)}>
//             <option value="left">Left</option>
//             <option value="center">Center</option>
//             <option value="right">Right</option>
//           </select>
//           <div className="label">Font size (px)</div>
//           <input className="input" type="number" value={block.data.fontSize || 16} onChange={(e) => onChange("fontSize", Number(e.target.value))} />
//         </div>
//       )}

//       {/* Image card (professional) */}
//       {block.type === "image" && (
//         <div className="card">
//           <h4>Image</h4>

//           {/* Upload controls */}
//           <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/*"
//               onChange={handleFileSelect}
//               style={{ display: "none" }}
//             />
//             <button className="small-btn" onClick={triggerFileInput}>
//               {uploading ? "Uploading..." : "Upload Image"}
//             </button>

//             <button
//               className="small-btn"
//               onClick={() => {
//                 // copy current URL to clipboard (if exists)
//                 if (block.data.url) {
//                   navigator.clipboard?.writeText(block.data.url).then(() => alert("Image URL copied"));
//                 } else {
//                   alert("No image URL to copy");
//                 }
//               }}
//             >
//               Copy URL
//             </button>

//             <button
//               className="small-btn"
//               onClick={() => {
//                 // quick clear
//                 removeImage();
//               }}
//               style={{ background: "#fee2e2" }}
//             >
//               Remove
//             </button>
//           </div>

//           {/* URL input */}
//           <div className="label">Image URL</div>
//           <input
//             className="input"
//             placeholder="https://example.com/image.jpg (or paste base64 data URL)"
//             value={block.data.url || ""}
//             onChange={(e) => onChange("url", e.target.value)}
//           />

//           <div className="label">Alt text</div>
//           <input className="input" value={block.data.alt || ""} onChange={(e) => onChange("alt", e.target.value)} />

//           {/* Preview */}
//           <div style={{ marginTop: 12 }}>
//             <div className="label">Preview</div>
//             <div style={{ marginTop: 8 }}>
//               {block.data.url ? (
//                 <img
//                   src={block.data.url}
//                   alt={block.data.alt || ""}
//                   style={{ maxWidth: "100%", borderRadius: 6, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}
//                 />
//               ) : (
//                 <div style={{ padding: 12, border: "1px dashed #e6eef7", borderRadius: 6, color: "#6b7280" }}>No image selected</div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Button card */}
//       {block.type === "button" && (
//         <div className="card">
//           <h4>Button</h4>
//           <div className="label">Label</div>
//           <input className="input" value={block.data.label || ""} onChange={(e) => onChange("label", e.target.value)} />
//           <div className="label">URL</div>
//           <input className="input" value={block.data.href || ""} onChange={(e) => onChange("href", e.target.value)} />
//           <div className="label">Background</div>
//           <input className="input" value={block.data.background || ""} onChange={(e) => onChange("background", e.target.value)} />
//           <div className="label">Text color</div>
//           <input className="input" value={block.data.color || ""} onChange={(e) => onChange("color", e.target.value)} />
//           <div className="label">Padding</div>
//           <input className="input" value={block.data.padding || ""} onChange={(e) => onChange("padding", e.target.value)} />
//         </div>
//       )}

//       {/* Header card */}
//       {block.type === "header" && (
//         <div className="card">
//           <h4>Header</h4>
//           <div className="label">Logo text</div>
//           <input className="input" value={block.data.logoText || ""} onChange={(e) => onChange("logoText", e.target.value)} />
//           <div className="label">Logo URL</div>
//           <input className="input" value={block.data.logoUrl || ""} onChange={(e) => onChange("logoUrl", e.target.value)} />
//           <div className="label">Nav 1</div>
//           <input className="input" value={block.data.nav1 || ""} onChange={(e) => onChange("nav1", e.target.value)} />
//           <div className="label">Nav 2</div>
//           <input className="input" value={block.data.nav2 || ""} onChange={(e) => onChange("nav2", e.target.value)} />
//           <div className="label">Nav 3</div>
//           <input className="input" value={block.data.nav3 || ""} onChange={(e) => onChange("nav3", e.target.value)} />
//           <div className="label">Alignment</div>
//           <select className="input" value={block.data.align || "left"} onChange={(e) => onChange("align", e.target.value)}>
//             <option value="left">Left</option>
//             <option value="center">Center</option>
//             <option value="right">Right</option>
//           </select>
//         </div>
//       )}

//       {/* Columns */}
//       {block.type === "columns" && (
//         <div className="card">
//           <h4>Columns</h4>
//           <div className="label">Columns</div>
//           <select className="input" value={block.data.columns || 2} onChange={(e) => onChange("columns", Number(e.target.value))}>
//             <option value={1}>1</option>
//             <option value={2}>2</option>
//           </select>

//           <div className="label">Left column HTML</div>
//           <textarea className="input" value={block.data.leftHtml || ""} onChange={(e) => onChange("leftHtml", e.target.value)} style={{ minHeight: 80 }} />
//           <div className="label">Left image URL</div>
//           <input className="input" value={block.data.leftImage || ""} onChange={(e) => onChange("leftImage", e.target.value)} />

//           {(block.data.columns || 2) > 1 && (
//             <>
//               <div className="label">Right column HTML</div>
//               <textarea className="input" value={block.data.rightHtml || ""} onChange={(e) => onChange("rightHtml", e.target.value)} style={{ minHeight: 80 }} />
//               <div className="label">Right image URL</div>
//               <input className="input" value={block.data.rightImage || ""} onChange={(e) => onChange("rightImage", e.target.value)} />
//             </>
//           )}
//         </div>
//       )}

//       {/* Social */}
//       {block.type === "social" && (
//         <div className="card">
//           <h4>Social</h4>
//           {(block.data.platforms || []).map((p, i) => (
//             <div key={i} style={{ border: "1px solid #f1f5f9", padding: 8, borderRadius: 6, marginBottom: 8 }}>
//               <div className="label">Platform</div>
//               <select className="input" value={p.name} onChange={(e) => updatePlatform(i, "name", e.target.value)}>
//                 <option value="facebook">Facebook</option>
//                 <option value="twitter">Twitter</option>
//                 <option value="instagram">Instagram</option>
//                 <option value="linkedin">LinkedIn</option>
//                 <option value="website">Website</option>
//               </select>
//               <div className="label">URL</div>
//               <input className="input" value={p.href} onChange={(e) => updatePlatform(i, "href", e.target.value)} />
//               <div style={{ marginTop: 6 }}>
//                 <button className="small-btn" onClick={() => removePlatform(i)}>Remove</button>
//               </div>
//             </div>
//           ))}
//           <div>
//             <button className="small-btn" onClick={addPlatform}>Add platform</button>
//           </div>
//         </div>
//       )}

//       {/* Footer */}
//       {block.type === "footer" && (
//         <div className="card">
//           <h4>Footer</h4>
//           <div className="label">Footer HTML</div>
//           <textarea className="input" value={block.data.text || ""} onChange={(e) => onChange("text", e.target.value)} style={{ minHeight: 80 }} />
//           <div className="label">Small text</div>
//           <input className="input" value={block.data.small || ""} onChange={(e) => onChange("small", e.target.value)} />
//           <div className="label">Alignment</div>
//           <select className="input" value={block.data.align || "center"} onChange={(e) => onChange("align", e.target.value)}>
//             <option value="left">Left</option>
//             <option value="center">Center</option>
//             <option value="right">Right</option>
//           </select>
//         </div>
//       )}

//       {/* Actions */}
//       {/* <div className="card">
//         <h4>Actions</h4>
//         <div style={{ display: "flex", gap: 8 }}>
//           <button className="small-btn" onClick={() => deleteBlock(block.id)} style={{ background: "#fee2e2" }}>
//             Delete
//           </button>
//         </div>
//       </div> */}
//     </div>
//   );
// }














// import React from "react";
// import { useStore } from "../store";

// export default function Inspector() {
//   const selectedId = useStore((s) => s.selectedId);
//   const blocks = useStore((s) => s.blocks);
//   const updateBlock = useStore((s) => s.updateBlock);
//   const deleteBlock = useStore((s) => s.deleteBlock);

//   const block = blocks.find((b) => b.id === selectedId);

//   if (!block) {
//     return (
//       <div>
//         <h3>Inspector</h3>
//         <div className="card">
//           <div style={{ color: "#6b7280" }}>Select a block to edit its properties</div>
//         </div>
//       </div>
//     );
//   }

//   function onChange(key, val) {
//     updateBlock(block.id, { [key]: val });
//   }

//   // social helpers
//   function updatePlatform(i, key, val) {
//     const platforms = (block.data.platforms || []).slice();
//     platforms[i] = { ...platforms[i], [key]: val };
//     updateBlock(block.id, { platforms });
//   }
//   function addPlatform() {
//     updateBlock(block.id, { platforms: [...(block.data.platforms || []), { name: "website", href: "#" }] });
//   }
//   function removePlatform(i) {
//     const platforms = (block.data.platforms || []).slice();
//     platforms.splice(i, 1);
//     updateBlock(block.id, { platforms });
//   }

//   return (
//     <div>
//       <h3>Inspector</h3>

//       <div className="card">
//         <h4>General</h4>
//         <div style={{ marginTop: 8 }}>
//           <div className="label">Type</div>
//           <div style={{ fontWeight: 600, marginTop: 6 }}>{block.type}</div>

//           <div className="label">ID</div>
//           <div style={{ color: "#6b7280", fontSize: 13 }}>{block.id}</div>
//         </div>
//       </div>

//       {block.type === "text" && (
//         <div className="card">
//           <h4>Typography</h4>
//           <div className="label">Text (HTML allowed)</div>
//           <textarea className="input" value={block.data.text || ""} onChange={(e) => onChange("text", e.target.value)} style={{ minHeight: 140 }} />

//           <div className="label">Alignment</div>
//           <select className="input" value={block.data.align || "left"} onChange={(e) => onChange("align", e.target.value)}>
//             <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option>
//           </select>

//           <div className="label">Font size (px)</div>
//           <input className="input" type="number" value={block.data.fontSize || 16} onChange={(e) => onChange("fontSize", Number(e.target.value))} />
//         </div>
//       )}

//       {block.type === "image" && (
//         <div className="card">
//           <h4>Image</h4>
//           <div className="label">Image URL</div>
//           <input className="input" value={block.data.url || ""} onChange={(e) => onChange("url", e.target.value)} />
//           <div className="label">Alt text</div>
//           <input className="input" value={block.data.alt || ""} onChange={(e) => onChange("alt", e.target.value)} />
//         </div>
//       )}

//       {block.type === "button" && (
//         <div className="card">
//           <h4>Button</h4>
//           <div className="label">Label</div>
//           <input className="input" value={block.data.label || ""} onChange={(e) => onChange("label", e.target.value)} />
//           <div className="label">URL</div>
//           <input className="input" value={block.data.href || ""} onChange={(e) => onChange("href", e.target.value)} />
//           <div className="label">Background</div>
//           <input className="input" value={block.data.background || ""} onChange={(e) => onChange("background", e.target.value)} />
//           <div className="label">Text color</div>
//           <input className="input" value={block.data.color || ""} onChange={(e) => onChange("color", e.target.value)} />
//           <div className="label">Padding</div>
//           <input className="input" value={block.data.padding || ""} onChange={(e) => onChange("padding", e.target.value)} />
//         </div>
//       )}

//       {block.type === "header" && (
//         <div className="card">
//           <h4>Header</h4>
//           <div className="label">Logo text</div>
//           <input className="input" value={block.data.logoText || ""} onChange={(e) => onChange("logoText", e.target.value)} />
//           <div className="label">Logo URL</div>
//           <input className="input" value={block.data.logoUrl || ""} onChange={(e) => onChange("logoUrl", e.target.value)} />
//           <div className="label">Nav 1</div>
//           <input className="input" value={block.data.nav1 || ""} onChange={(e) => onChange("nav1", e.target.value)} />
//           <div className="label">Nav 2</div>
//           <input className="input" value={block.data.nav2 || ""} onChange={(e) => onChange("nav2", e.target.value)} />
//           <div className="label">Nav 3</div>
//           <input className="input" value={block.data.nav3 || ""} onChange={(e) => onChange("nav3", e.target.value)} />
//           <div className="label">Alignment</div>
//           <select className="input" value={block.data.align || "left"} onChange={(e) => onChange("align", e.target.value)}>
//             <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option>
//           </select>
//         </div>
//       )}

//       {block.type === "columns" && (
//         <div className="card">
//           <h4>Columns</h4>
//           <div className="label">Columns</div>
//           <select className="input" value={block.data.columns || 2} onChange={(e) => onChange("columns", Number(e.target.value))}><option value={1}>1</option><option value={2}>2</option></select>
//           <div className="label">Left column HTML</div>
//           <textarea className="input" value={block.data.leftHtml || ""} onChange={(e) => onChange("leftHtml", e.target.value)} style={{ minHeight: 80 }} />
//           <div className="label">Left image URL</div>
//           <input className="input" value={block.data.leftImage || ""} onChange={(e) => onChange("leftImage", e.target.value)} />
//           { (block.data.columns || 2) > 1 && (
//             <>
//               <div className="label">Right column HTML</div>
//               <textarea className="input" value={block.data.rightHtml || ""} onChange={(e) => onChange("rightHtml", e.target.value)} style={{ minHeight: 80 }} />
//               <div className="label">Right image URL</div>
//               <input className="input" value={block.data.rightImage || ""} onChange={(e) => onChange("rightImage", e.target.value)} />
//             </>
//           )}
//         </div>
//       )}

//       {block.type === "social" && (
//         <div className="card">
//           <h4>Social</h4>
//           {(block.data.platforms || []).map((p, i) => (
//             <div key={i} style={{ border: "1px solid #f1f5f9", padding: 8, borderRadius: 6, marginBottom: 8 }}>
//               <div className="label">Platform</div>
//               <select className="input" value={p.name} onChange={(e) => updatePlatform(i, "name", e.target.value)}>
//                 <option value="facebook">Facebook</option>
//                 <option value="twitter">Twitter</option>
//                 <option value="instagram">Instagram</option>
//                 <option value="linkedin">LinkedIn</option>
//                 <option value="website">Website</option>
//               </select>
//               <div className="label">URL</div>
//               <input className="input" value={p.href} onChange={(e) => updatePlatform(i, "href", e.target.value)} />
//               <div style={{ marginTop: 6 }}>
//                 <button className="small-btn" onClick={() => removePlatform(i)}>Remove</button>
//               </div>
//             </div>
//           ))}
//           <div>
//             <button className="small-btn" onClick={addPlatform}>Add platform</button>
//           </div>
//         </div>
//       )}

//       {block.type === "footer" && (
//         <div className="card">
//           <h4>Footer</h4>
//           <div className="label">Footer HTML</div>
//           <textarea className="input" value={block.data.text || ""} onChange={(e) => onChange("text", e.target.value)} style={{ minHeight: 80 }} />
//           <div className="label">Small text</div>
//           <input className="input" value={block.data.small || ""} onChange={(e) => onChange("small", e.target.value)} />
//           <div className="label">Alignment</div>
//           <select className="input" value={block.data.align || "center"} onChange={(e) => onChange("align", e.target.value)}><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select>
//         </div>
//       )}

//       <div className="card">
//         <h4>Actions</h4>
//         <div style={{ display: "flex", gap: 8 }}>
//           <button className="small-btn" onClick={() => deleteBlock(block.id)} style={{ background: "#fee2e2" }}>Delete</button>
//         </div>
//       </div>
//     </div>
//   );
// }










// import React from 'react'
// import { useStore } from '../store'

// export default function Inspector() {
//   const selectedId = useStore(state => state.selectedId)
//   const template = useStore(state => state.template)
//   const updateBlock = useStore(state => state.updateBlock)

//   if (!selectedId) return (
//     <div className="inspector">
//       <h3>Inspector</h3>
//       <div className="inspector-empty">Select a block to edit its properties</div>
//     </div>
//   )

//   function findNodeById(root, id) {
//     if (root.id === id) return root
//     if (!root.children) return null
//     for (const c of root.children) {
//       const found = findNodeById(c, id)
//       if (found) return found
//     }
//     return null
//   }

//   const node = findNodeById(template, selectedId)
//   if (!node) return (
//     <div className="inspector">
//       <h3>Inspector</h3>
//       <div className="inspector-empty">Selected block not found</div>
//     </div>
//   )

//   function onChangeProp(key, value) {
//     updateBlock(node.id, { [key]: value })
//   }

//   // helper for social platforms editing
//   function updatePlatform(index, key, value) {
//     const platforms = (node.props.platforms || []).slice()
//     platforms[index] = { ...platforms[index], [key]: value }
//     updateBlock(node.id, { platforms })
//   }
//   function addPlatform() {
//     const platforms = (node.props.platforms || []).slice()
//     platforms.push({ name: 'facebook', href: '#' })
//     updateBlock(node.id, { platforms })
//   }
//   function removePlatform(i) {
//     const platforms = (node.props.platforms || []).slice()
//     platforms.splice(i, 1)
//     updateBlock(node.id, { platforms })
//   }

//   return (
//     <div className="inspector">
//       <h3>Inspector</h3>
//       <div className="inspector-section">
//         <div className="inspector-row"><strong>Type:</strong> {node.type}</div>
//         <div className="inspector-row"><strong>ID:</strong> {node.id}</div>
//       </div>

//       {node.type === 'text' && (
//         <div className="inspector-section">
//           <label>Text</label>
//           <textarea value={node.props.text} onChange={e => onChangeProp('text', e.target.value)} />
//           <label>Alignment</label>
//           <select value={node.props.align || 'left'} onChange={e => onChangeProp('align', e.target.value)}>
//             <option value="left">Left</option>
//             <option value="center">Center</option>
//             <option value="right">Right</option>
//           </select>
//           <label>Font size</label>
//           <input type="number" value={node.props.fontSize || 16} onChange={e => onChangeProp('fontSize', Number(e.target.value))} />
//         </div>
//       )}

//       {node.type === 'image' && (
//         <div className="inspector-section">
//           <label>Image URL</label>
//           <input value={node.props.src} onChange={e => onChangeProp('src', e.target.value)} />
//           <label>Alt text</label>
//           <input value={node.props.alt || ''} onChange={e => onChangeProp('alt', e.target.value)} />
//         </div>
//       )}

//       {node.type === 'button' && (
//         <div className="inspector-section">
//           <label>Label</label>
//           <input value={node.props.label} onChange={e => onChangeProp('label', e.target.value)} />
//           <label>URL</label>
//           <input value={node.props.href} onChange={e => onChangeProp('href', e.target.value)} />
//           <label>Background</label>
//           <input value={node.props.background} onChange={e => onChangeProp('background', e.target.value)} />
//           <label>Text color</label>
//           <input value={node.props.color} onChange={e => onChangeProp('color', e.target.value)} />
//           <label>Padding</label>
//           <input value={node.props.padding} onChange={e => onChangeProp('padding', e.target.value)} />
//         </div>
//       )}

//       {node.type === 'header' && (
//         <div className="inspector-section">
//           <label>Logo text</label>
//           <input value={node.props.logoText || ''} onChange={e => onChangeProp('logoText', e.target.value)} />
//           <label>Logo URL (image)</label>
//           <input value={node.props.logoUrl || ''} onChange={e => onChangeProp('logoUrl', e.target.value)} />
//           <label>Nav 1</label>
//           <input value={node.props.nav1 || ''} onChange={e => onChangeProp('nav1', e.target.value)} />
//           <label>Nav 2</label>
//           <input value={node.props.nav2 || ''} onChange={e => onChangeProp('nav2', e.target.value)} />
//           <label>Nav 3</label>
//           <input value={node.props.nav3 || ''} onChange={e => onChangeProp('nav3', e.target.value)} />
//           <label>Alignment</label>
//           <select value={node.props.align || 'left'} onChange={e => onChangeProp('align', e.target.value)}>
//             <option value="left">Left</option>
//             <option value="center">Center</option>
//             <option value="right">Right</option>
//           </select>
//         </div>
//       )}

//       {node.type === 'columns' && (
//         <div className="inspector-section">
//           <label>Columns</label>
//           <select value={node.props.columns || 2} onChange={e => onChangeProp('columns', Number(e.target.value))}>
//             <option value={1}>1</option>
//             <option value={2}>2</option>
//           </select>

//           <hr />
//           <label>Left column HTML</label>
//           <textarea value={node.props.leftHtml || ''} onChange={e => onChangeProp('leftHtml', e.target.value)} />

//           <label>Left column image URL (optional)</label>
//           <input value={node.props.leftImage || ''} onChange={e => onChangeProp('leftImage', e.target.value)} />

//           { (node.props.columns || 2) > 1 && (
//             <>
//               <label>Right column HTML</label>
//               <textarea value={node.props.rightHtml || ''} onChange={e => onChangeProp('rightHtml', e.target.value)} />
//               <label>Right column image URL (optional)</label>
//               <input value={node.props.rightImage || ''} onChange={e => onChangeProp('rightImage', e.target.value)} />
//             </>
//           )}
//         </div>
//       )}

//       {node.type === 'footer' && (
//         <div className="inspector-section">
//           <label>Footer HTML</label>
//           <textarea value={node.props.text || ''} onChange={e => onChangeProp('text', e.target.value)} />
//           <label>Small text</label>
//           <input value={node.props.small || ''} onChange={e => onChangeProp('small', e.target.value)} />
//           <label>Alignment</label>
//           <select value={node.props.align || 'center'} onChange={e => onChangeProp('align', e.target.value)}>
//             <option value="left">Left</option>
//             <option value="center">Center</option>
//             <option value="right">Right</option>
//           </select>
//         </div>
//       )}

//       {node.type === 'social' && (
//         <div className="inspector-section">
//           <label>Social platforms</label>
//           {(node.props.platforms || []).map((p, i) => (
//             <div key={i} style={{ border: '1px solid #eee', padding: 8, borderRadius: 6, marginBottom: 8 }}>
//               <label>Platform</label>
//               <select value={p.name} onChange={e => updatePlatform(i, 'name', e.target.value)}>
//                 <option value="facebook">Facebook</option>
//                 <option value="twitter">Twitter</option>
//                 <option value="instagram">Instagram</option>
//                 <option value="linkedin">LinkedIn</option>
//                 <option value="website">Website</option>
//               </select>
//               <label>URL</label>
//               <input value={p.href} onChange={e => updatePlatform(i, 'href', e.target.value)} />
//               <div style={{ marginTop: 6 }}>
//                 <button onClick={() => removePlatform(i)}>Remove</button>
//               </div>
//             </div>
//           ))}
//           <div>
//             <button onClick={addPlatform}>Add platform</button>
//           </div>
//         </div>
//       )}

//     </div>
//   )
// }








// import React from 'react'
// import useStore from '../store'

// export default function Inspector() {
//   const selectedId = useStore(state => state.selectedId)
//   const template = useStore(state => state.template)
//   const updateBlock = useStore(state => state.updateBlock)

//   if (!selectedId) return (
//     <div className="inspector">
//       <h3>Inspector</h3>
//       <div className="inspector-empty">Select a block to edit its properties</div>
//     </div>
//   )

//   function findNodeById(root, id) {
//     if (root.id === id) return root
//     if (!root.children) return null
//     for (const c of root.children) {
//       const found = findNodeById(c, id)
//       if (found) return found
//     }
//     return null
//   }

//   const node = findNodeById(template, selectedId)
//   if (!node) return (
//     <div className="inspector">
//       <h3>Inspector</h3>
//       <div className="inspector-empty">Selected block not found</div>
//     </div>
//   )

//   function onChangeProp(key, value) {
//     updateBlock(node.id, { [key]: value })
//   }

//   return (
//     <div className="inspector">
//       <h3>Inspector</h3>
//       <div className="inspector-section">
//         <div className="inspector-row"><strong>Type:</strong> {node.type}</div>
//         <div className="inspector-row"><strong>ID:</strong> {node.id}</div>
//       </div>

//       {node.type === 'text' && (
//         <div className="inspector-section">
//           <label>Text</label>
//           <textarea value={node.props.text} onChange={e => onChangeProp('text', e.target.value)} />
//           <label>Alignment</label>
//           <select value={node.props.align || 'left'} onChange={e => onChangeProp('align', e.target.value)}>
//             <option value="left">Left</option>
//             <option value="center">Center</option>
//             <option value="right">Right</option>
//           </select>
//           <label>Font size</label>
//           <input type="number" value={node.props.fontSize || 16} onChange={e => onChangeProp('fontSize', Number(e.target.value))} />
//         </div>
//       )}

//       {node.type === 'image' && (
//         <div className="inspector-section">
//           <label>Image URL</label>
//           <input value={node.props.src} onChange={e => onChangeProp('src', e.target.value)} />
//           <label>Alt text</label>
//           <input value={node.props.alt || ''} onChange={e => onChangeProp('alt', e.target.value)} />
//         </div>
//       )}

//       {node.type === 'button' && (
//         <div className="inspector-section">
//           <label>Label</label>
//           <input value={node.props.label} onChange={e => onChangeProp('label', e.target.value)} />
//           <label>URL</label>
//           <input value={node.props.href} onChange={e => onChangeProp('href', e.target.value)} />
//           <label>Background</label>
//           <input value={node.props.background} onChange={e => onChangeProp('background', e.target.value)} />
//           <label>Text color</label>
//           <input value={node.props.color} onChange={e => onChangeProp('color', e.target.value)} />
//           <label>Padding</label>
//           <input value={node.props.padding} onChange={e => onChangeProp('padding', e.target.value)} />
//         </div>
//       )}

//     </div>
//   )
// }