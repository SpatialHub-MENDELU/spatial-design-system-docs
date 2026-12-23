/**
 * List of components, primitives, properties and events sourced from:
 * https://sds.spatialhub.cz/getting-started/introduction.html
 */

export const sdsComponentsAndPrimitives = [
  "sds-button", "sds-checkbox", "sds-menu", "sds-row", "sds-switch", "sds-textbox",
  "auto-position", "auto-scale", "billboard", "circle", "fit-into-fov", "flexbox", "follow-camera",
  "grid", "interaction", "clickable", "hoverable", "draggable", "stretchable", "attach-to", "controllers", "hands"
].map(name => ({ type: "component", value: name }));

export const sdsProperties = [
  "hAlign", "vAlign", "factor", "spacing", "margin", "useFrontFace", "direction", "gap", "mainAlign",
  "secondaryAlign", "wrap", "angle", "distance", "columns", "rows"
].map(name => ({ type: "property", value: name }));

export const sdsEvents = [
  "fit", "hover-started", "hover-ended", "press-started", "press-ended", "click", "click-nothing",
  "drag-started", "drag-moved", "drag-ended", "stretch-started", "stretch-moved", "stretch-ended"
].map(name => ({ type: "event", value: name }));
