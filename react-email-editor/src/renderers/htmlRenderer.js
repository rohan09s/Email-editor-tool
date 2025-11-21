// src/renderers/htmlRenderer.js
function escapeHtml(str) {
  if (!str && str !== 0) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
function attrEscape(str) {
  if (!str && str !== 0) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderText(data) {
  const raw = data.text || "";
  const align = data.align || "left";
  const fontSize = data.fontSize ? `${data.fontSize}px` : "16px";
  return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="${align}" style="font-size:${fontSize};padding:8px 0">${raw}</td></tr></table>`;
}
function renderImage(data) {
  const src = attrEscape(data.url || data.src || "");
  const alt = attrEscape(data.alt || "");
  return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:8px 0"><img src="${src}" alt="${alt}" style="max-width:100%;height:auto;border-radius:4px;display:block" /></td></tr></table>`;
}
function renderButton(data) {
  const label = attrEscape(data.label || "Button");
  const href = attrEscape(data.href || "#");
  const background = attrEscape(data.background || "#2563eb");
  const color = attrEscape(data.color || "#ffffff");
  const padding = attrEscape(data.padding || "10px 16px");
  return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:12px 0"><a href="${href}" style="background:${background};color:${color};display:inline-block;padding:${padding};border-radius:6px;text-decoration:none;">${label}</a></td></tr></table>`;
}
function renderHeader(data) {
  const logoUrl = attrEscape(data.logoUploadedImage || data.logoUrl || "");
  const logoText = data.logoText || "";
  const nav1 = data.nav1 || "";
  const nav2 = data.nav2 || "";
  const nav3 = data.nav3 || "";
  const align = data.align || "left";
  return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation" style="padding:12px 0"><tr><td style="vertical-align:middle" align="${align}">${logoUrl ? `<img src="${logoUrl}" alt="${attrEscape(logoText)}" style="height:40px;display:block" />` : `<div style="font-weight:700;font-size:18px">${logoText}</div>`}</td><td style="vertical-align:middle" align="right"><span style="font-size:14px;color:#333">${nav1 ? escapeHtml(nav1) : ""}</span>${nav2 ? ` <span style="margin-left:12px;font-size:14px;color:#333">${escapeHtml(nav2)}</span>` : ""}${nav3 ? ` <span style="margin-left:12px;font-size:14px;color:#333">${escapeHtml(nav3)}</span>` : ""}</td></tr></table>`;
}
function renderColumns(block) {
  const data = block.data || {};
  const cols = data.columns || 2;
  const leftHtml = data.leftHtml || "";
  const rightHtml = data.rightHtml || "";
  const leftImg = attrEscape(data.leftUploadedImage || data.leftImage || "");
  const rightImg = attrEscape(data.rightUploadedImage || data.rightImage || "");

  const leftInner = (block.leftInnerBlocks || []).map((b) => renderBlock(b)).join("");
  const rightInner = (block.rightInnerBlocks || []).map((b) => renderBlock(b)).join("");

  if (cols === 1) {
    const leftPart = (leftImg ? `<img src="${leftImg}" alt="" style="max-width:100%;height:auto;border-radius:4px;display:block;margin-bottom:8px" />` : "") + leftHtml + leftInner;
    return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td style="padding:8px 0">${leftPart}</td></tr></table>`;
  }

  return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr>
    <td valign="top" width="50%" style="padding:8px">
      ${leftImg ? `<img src="${leftImg}" alt="" style="max-width:100%;height:auto;border-radius:4px;display:block;margin-bottom:8px" />` : ''}
      ${leftHtml}
      ${leftInner}
    </td>
    <td valign="top" width="50%" style="padding:8px">
      ${rightImg ? `<img src="${rightImg}" alt="" style="max-width:100%;height:auto;border-radius:4px;display:block;margin-bottom:8px" />` : ''}
      ${rightHtml}
      ${rightInner}
    </td>
  </tr></table>`;
}
function renderFooter(data) {
  const raw = data.text || "";
  const small = data.small || "";
  const align = data.align || "center";
  return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="${align}" style="padding:12px 0;color:#666;font-size:13px">${raw}${small ? `<div style="margin-top:6px;font-size:12px">${escapeHtml(small)}</div>` : ""}</td></tr></table>`;
}
function renderSocial(data) {
  const platforms = data.platforms || [];
  const items = platforms.map((p) => {
    const href = attrEscape(p.href || "#");
    const name = p.name || "link";
    const label = name === "facebook" ? "Facebook" : name === "twitter" ? "Twitter" : name === "instagram" ? "Instagram" : name === "linkedin" ? "LinkedIn" : "Website";
    const icon = p.iconDataUrl || "";
    if (icon) {
      return `<a href="${href}" style="text-decoration:none;margin:0 6px"><img src="${attrEscape(icon)}" alt="${escapeHtml(label)}" style="width:20px;height:20px;display:inline-block;vertical-align:middle" /> <span style="font-size:13px;color:#333;display:none">${escapeHtml(label)}</span></a>`;
    }
    const emoji = name === "facebook" ? "🔵" : name === "twitter" ? "🐦" : name === "instagram" ? "📸" : name === "linkedin" ? "💼" : "🔗";
    return `<a href="${href}" style="text-decoration:none;margin:0 6px">${emoji} <span style="font-size:13px;color:#333">${escapeHtml(label)}</span></a>`;
  }).join("");
  return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:12px 0">${items}</td></tr></table>`;
}

function renderBlock(b) {
  if (!b || !b.type) return "";
  const data = b.data || {};
  if (b.type === "text") return renderText(data);
  if (b.type === "image") return renderImage(data);
  if (b.type === "button") return renderButton(data);
  if (b.type === "header") return renderHeader(data);
  if (b.type === "columns") return renderColumns(b); // pass block for inner blocks
  if (b.type === "footer") return renderFooter(data);
  if (b.type === "social") return renderSocial(data);
  return "";
}

export default function renderHTML(blocks) {
  if (!Array.isArray(blocks)) blocks = [];
  const body = blocks.map((b) => renderBlock(b)).join("\n");

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Email</title>
    <style>
      body { margin:0; padding:0; background:#ffffff; }
      img { border:0; -ms-interpolation-mode:bicubic; display:block; }
      a { color: inherit; text-decoration: none; }
      .email-container{ max-width:600px; margin:0 auto; padding:20px; }
    </style>
  </head>
  <body>
    <div class="email-container">
      ${body}
    </div>
  </body>
</html>`;
}






// function escapeHtml(str) {
//   if (!str && str !== 0) return "";
//   return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
// }
// function attrEscape(str) {
//   if (!str && str !== 0) return "";
//   return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
// }

// function renderText(data) {
//   const raw = data.text || "";
//   const align = data.align || "left";
//   const fontSize = data.fontSize ? `${data.fontSize}px` : "16px";
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="${align}" style="font-size:${fontSize};padding:8px 0">${raw}</td></tr></table>`;
// }
// function renderImage(data) {
//   const src = attrEscape(data.url || "");
//   const alt = attrEscape(data.alt || "");
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:8px 0"><img src="${src}" alt="${alt}" style="max-width:100%;height:auto;border-radius:4px;display:block" /></td></tr></table>`;
// }
// function renderButton(data) {
//   const label = attrEscape(data.label || "Button");
//   const href = attrEscape(data.href || "#");
//   const background = attrEscape(data.background || "#2563eb");
//   const color = attrEscape(data.color || "#ffffff");
//   const padding = attrEscape(data.padding || "10px 16px");
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:12px 0"><a href="${href}" style="background:${background};color:${color};display:inline-block;padding:${padding};border-radius:6px;text-decoration:none;">${label}</a></td></tr></table>`;
// }
// function renderHeader(data) {
//   const logoUrl = attrEscape(data.logoUrl || "");
//   const logoText = data.logoText || "";
//   const nav1 = data.nav1 || "";
//   const nav2 = data.nav2 || "";
//   const nav3 = data.nav3 || "";
//   const align = data.align || "left";
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation" style="padding:12px 0"><tr><td style="vertical-align:middle" align="${align}">${logoUrl ? `<img src="${logoUrl}" alt="${attrEscape(logoText)}" style="height:40px;display:block" />` : `<div style="font-weight:700;font-size:18px">${logoText}</div>`}</td><td style="vertical-align:middle" align="right"><span style="font-size:14px;color:#333">${nav1 ? escapeHtml(nav1) : ""}</span>${nav2 ? ` <span style="margin-left:12px;font-size:14px;color:#333">${escapeHtml(nav2)}</span>` : ""}${nav3 ? ` <span style="margin-left:12px;font-size:14px;color:#333">${escapeHtml(nav3)}</span>` : ""}</td></tr></table>`;
// }
// function renderColumns(data) {
//   const cols = data.columns || 2;
//   const leftHtml = data.leftHtml || "";
//   const rightHtml = data.rightHtml || "";
//   const leftImg = attrEscape(data.leftImage || "");
//   const rightImg = attrEscape(data.rightImage || "");
//   if (cols === 1) {
//     const leftPart = (leftImg ? `<img src="${leftImg}" alt="" style="max-width:100%;height:auto;border-radius:4px;display:block;margin-bottom:8px" />` : "") + leftHtml;
//     return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td style="padding:8px 0">${leftPart}</td></tr></table>`;
//   }
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td valign="top" width="50%" style="padding:8px">${leftImg ? `<img src="${leftImg}" alt="" style="max-width:100%;height:auto;border-radius:4px;display:block;margin-bottom:8px" />` : ""}${leftHtml}</td><td valign="top" width="50%" style="padding:8px">${rightImg ? `<img src="${rightImg}" alt="" style="max-width:100%;height:auto;border-radius:4px;display:block;margin-bottom:8px" />` : ""}${rightHtml}</td></tr></table>`;
// }
// function renderFooter(data) {
//   const raw = data.text || "";
//   const small = data.small || "";
//   const align = data.align || "center";
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="${align}" style="padding:12px 0;color:#666;font-size:13px">${raw}${small ? `<div style="margin-top:6px;font-size:12px">${escapeHtml(small)}</div>` : ""}</td></tr></table>`;
// }
// function renderSocial(data) {
//   const platforms = data.platforms || [];
//   const items = platforms.map((p) => {
//     const href = attrEscape(p.href || "#");
//     const name = p.name || "link";
//     const label = name === "facebook" ? "Facebook" : name === "twitter" ? "Twitter" : name === "instagram" ? "Instagram" : name === "linkedin" ? "LinkedIn" : "Website";
//     const emoji = name === "facebook" ? "🔵" : name === "twitter" ? "🐦" : name === "instagram" ? "📸" : name === "linkedin" ? "💼" : "🔗";
//     return `<a href="${href}" style="text-decoration:none;margin:0 6px">${emoji} <span style="font-size:13px;color:#333">${escapeHtml(label)}</span></a>`;
//   }).join("");
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:12px 0">${items}</td></tr></table>`;
// }

// export function renderHTML(blocks) {
//   if (!Array.isArray(blocks)) blocks = [];
//   const body = blocks.map((b) => {
//     if (!b || !b.type) return "";
//     const d = b.data || {};
//     if (b.type === "text") return renderText(d);
//     if (b.type === "image") return renderImage(d);
//     if (b.type === "button") return renderButton(d);
//     if (b.type === "header") return renderHeader(d);
//     if (b.type === "columns") return renderColumns(d);
//     if (b.type === "footer") return renderFooter(d);
//     if (b.type === "social") return renderSocial(d);
//     return "";
//   }).join("\n");

//   return `<!doctype html>
// <html>
//   <head>
//     <meta charset="utf-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <title>Email</title>
//     <style>
//       body { margin:0; padding:0; background:#ffffff; }
//       img { border:0; -ms-interpolation-mode:bicubic; display:block; }
//       a { color: inherit; text-decoration: none; }
//       .email-container{ max-width:600px; margin:0 auto; padding:20px; }
//     </style>
//   </head>
//   <body>
//     <div class="email-container">
//       ${body}
//     </div>
//   </body>
// </html>`;
// }

// export default renderHTML;












// function escapeHtml(str) {
//   if (!str && str !== 0) return ''
//   return String(str)
//     .replace(/&/g, '&amp;')
//     .replace(/</g, '&lt;')
//     .replace(/>/g, '&gt;')
//     .replace(/\"/g, '&quot;')
//     .replace(/'/g, '&#039;')
// }

// // note: for HTML fragments where we intentionally accept simple HTML (like user content),
// // we avoid escaping the whole content so headings/links work. Only escape attributes.
// function attrEscape(str) {
//   if (!str && str !== 0) return ''
//   return String(str)
//     .replace(/&/g, '&amp;')
//     .replace(/\"/g, '&quot;')
//     .replace(/'/g, '&#039;')
// }

// function renderText(node) {
//   const raw = node.props.text || ''
//   const align = node.props.align || 'left'
//   const fontSize = node.props.fontSize ? `${node.props.fontSize}px` : '16px'
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="${align}" style="font-size:${fontSize};padding:8px 0">${raw}</td></tr></table>`
// }

// function renderImage(node) {
//   const src = attrEscape(node.props.src)
//   const alt = attrEscape(node.props.alt || '')
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:8px 0"><img src="${src}" alt="${alt}" style="max-width:100%;height:auto;border-radius:4px;display:block" /></td></tr></table>`
// }

// function renderButton(node) {
//   const label = attrEscape(node.props.label || 'Button')
//   const href = attrEscape(node.props.href || '#')
//   const background = attrEscape(node.props.background || '#2563eb')
//   const color = attrEscape(node.props.color || '#ffffff')
//   const padding = attrEscape(node.props.padding || '10px 16px')
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:12px 0"><a href="${href}" style="background:${background};color:${color};display:inline-block;padding:${padding};border-radius:6px;text-decoration:none;">${label}</a></td></tr></table>`
// }

// function renderHeader(node) {
//   const logoUrl = attrEscape(node.props.logoUrl || '')
//   const logoText = node.props.logoText || ''
//   const nav1 = node.props.nav1 || ''
//   const nav2 = node.props.nav2 || ''
//   const nav3 = node.props.nav3 || ''
//   const align = node.props.align || 'left'

//   // simple table-based header (two columns: logo + nav)
//   return `
//   <table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation" style="padding:12px 0">
//     <tr>
//       <td style="vertical-align:middle" align="${align}">
//         ${logoUrl ? `<img src="${logoUrl}" alt="${attrEscape(logoText)}" style="height:40px;display:block" />` : `<div style="font-weight:700;font-size:18px">${logoText}</div>`}
//       </td>
//       <td style="vertical-align:middle" align="right">
//         <span style="font-size:14px;color:#333">${nav1 ? escapeHtml(nav1) : ''}</span>
//         ${nav2 ? ` <span style="margin-left:12px;font-size:14px;color:#333">${escapeHtml(nav2)}</span>` : ''}
//         ${nav3 ? ` <span style="margin-left:12px;font-size:14px;color:#333">${escapeHtml(nav3)}</span>` : ''}
//       </td>
//     </tr>
//   </table>`
// }

// function renderColumns(node) {
//   const cols = node.props.columns || 2
//   const leftHtml = node.props.leftHtml || ''
//   const rightHtml = node.props.rightHtml || ''
//   const leftImg = attrEscape(node.props.leftImage || '')
//   const rightImg = attrEscape(node.props.rightImage || '')

//   if (cols === 1) {
//     const leftPart = (leftImg ? `<img src="${leftImg}" alt="" style="max-width:100%;height:auto;border-radius:4px;display:block;margin-bottom:8px" />` : '') + leftHtml
//     return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td style="padding:8px 0">${leftPart}</td></tr></table>`
//   }

//   // two-column table
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr>
//     <td valign="top" width="50%" style="padding:8px">
//       ${leftImg ? `<img src="${leftImg}" alt="" style="max-width:100%;height:auto;border-radius:4px;display:block;margin-bottom:8px" />` : ''}
//       ${leftHtml}
//     </td>
//     <td valign="top" width="50%" style="padding:8px">
//       ${rightImg ? `<img src="${rightImg}" alt="" style="max-width:100%;height:auto;border-radius:4px;display:block;margin-bottom:8px" />` : ''}
//       ${rightHtml}
//     </td>
//   </tr></table>`
// }

// function renderFooter(node) {
//   const raw = node.props.text || ''
//   const small = node.props.small || ''
//   const align = node.props.align || 'center'
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="${align}" style="padding:12px 0;color:#666;font-size:13px">${raw}${small ? `<div style="margin-top:6px;font-size:12px">${escapeHtml(small)}</div>` : ''}</td></tr></table>`
// }

// function renderSocial(node) {
//   const platforms = node.props.platforms || []
//   // inline icons (use simple text fallback)
//   const items = platforms.map(p => {
//     const href = attrEscape(p.href || '#')
//     const name = p.name || 'link'
//     const label = name === 'facebook' ? 'Facebook' : name === 'twitter' ? 'Twitter' : name === 'instagram' ? 'Instagram' : name === 'linkedin' ? 'LinkedIn' : 'Website'
//     // images are not included; simple link text/emoji
//     const emoji = name === 'facebook' ? '🔵' : name === 'twitter' ? '🐦' : name === 'instagram' ? '📸' : name === 'linkedin' ? '💼' : '🔗'
//     return `<a href="${href}" style="text-decoration:none;margin:0 6px">${emoji} <span style="font-size:13px;color:#333">${escapeHtml(label)}</span></a>`
//   }).join('')

//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:12px 0">${items}</td></tr></table>`
// }

// export function renderHTMLFragment(node) {
//   if (!node) return ''
//   if (node.type === 'text') return renderText(node)
//   if (node.type === 'image') return renderImage(node)
//   if (node.type === 'button') return renderButton(node)
//   if (node.type === 'header') return renderHeader(node)
//   if (node.type === 'columns') return renderColumns(node)
//   if (node.type === 'footer') return renderFooter(node)
//   if (node.type === 'social') return renderSocial(node)
//   // container
//   if (node.children && node.children.length) {
//     return node.children.map(child => renderHTMLFragment(child)).join('\n')
//   }
//   return ''
// }

// export function renderHTML(root) {
//   const body = renderHTMLFragment(root)
//   return `<!doctype html>
// <html>
//   <head>
//     <meta charset="utf-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <title>Email</title>
//     <style>
//       /* basic email reset */
//       body { margin:0; padding:0; background: ${escapeHtml(root.props.background || '#ffffff')}; }
//       img { border:0; -ms-interpolation-mode:bicubic; display:block; }
//       a { color: inherit; text-decoration: none; }
//       .email-container{ max-width:600px; margin:0 auto; padding:${escapeHtml(String(root.props.padding || 20))}px; }
//     </style>
//   </head>
//   <body>
//     <div class="email-container">
//       ${body}
//     </div>
//   </body>
// </html>`
// }

// export default renderHTML







// function escapeHtml(str) {
//   if (!str && str !== 0) return ''
//   return String(str)
//     .replace(/&/g, '&amp;')
//     .replace(/</g, '&lt;')
//     .replace(/>/g, '&gt;')
//     .replace(/\"/g, '&quot;')
//     .replace(/'/g, '&#039;')
// }

// function renderText(node) {
//   const text = node.props.text || ''
//   const align = node.props.align || 'left'
//   const fontSize = node.props.fontSize ? `${node.props.fontSize}px` : '16px'
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="${align}" style="font-size:${fontSize};padding:8px 0">${text}</td></tr></table>`
// }

// function renderImage(node) {
//   const src = escapeHtml(node.props.src)
//   const alt = escapeHtml(node.props.alt || '')
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:8px 0"><img src="${src}" alt="${alt}" style="max-width:100%;height:auto;border-radius:4px"/></td></tr></table>`
// }

// function renderButton(node) {
//   const label = escapeHtml(node.props.label || 'Button')
//   const href = escapeHtml(node.props.href || '#')
//   const background = escapeHtml(node.props.background || '#2563eb')
//   const color = escapeHtml(node.props.color || '#ffffff')
//   const padding = escapeHtml(node.props.padding || '10px 16px')
//   return `<table width="100%" border="0" cellspacing="0" cellpadding="0" role="presentation"><tr><td align="center" style="padding:12px 0"><a href="${href}" style="background:${background};color:${color};display:inline-block;padding:${padding};border-radius:6px;text-decoration:none;">${label}</a></td></tr></table>`
// }

// export function renderHTMLFragment(node) {
//   if (!node) return ''
//   if (node.type === 'text') return renderText(node)
//   if (node.type === 'image') return renderImage(node)
//   if (node.type === 'button') return renderButton(node)
//   // container
//   if (node.children && node.children.length) {
//     return node.children.map(child => renderHTMLFragment(child)).join('\n')
//   }
//   return ''
// }

// export function renderHTML(root) {
//   const body = renderHTMLFragment(root)
//   return `<!doctype html>
// <html>
//   <head>
//     <meta charset="utf-8" />
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <title>Email</title>
//     <style>
//       /* simple reset for email */
//       body { margin:0; padding:0; background: ${escapeHtml(root.props.background || '#ffffff')}; }
//       img { border:0; -ms-interpolation-mode:bicubic; }
//       a { color: inherit; }
//       .email-container{ max-width:600px; margin:0 auto; padding:${escapeHtml(String(root.props.padding || 20))}px; }
//     </style>
//   </head>
//   <body>
//     <div class="email-container">
//       ${body}
//     </div>
//   </body>
// </html>`
// }

// export default renderHTML