// @usewaypoint/block-heading 0.0.3 (MIT, Waypoint), as published on npm.
import { FONT_FAMILY_NAMES, getFontFamily } from '../documents/blocks/helpers/fontFamily';
// src/index.tsx
import React from "react";
import { z } from "zod";
import { sanitizer } from "@usewaypoint/block-text"; // denma: rich text headings
var COLOR_SCHEMA = z.string().regex(/^#[0-9a-fA-F]{6}$/).nullable().optional();
var PADDING_SCHEMA = z.object({
  top: z.number(),
  bottom: z.number(),
  right: z.number(),
  left: z.number()
}).optional().nullable();
var getPadding = (padding) => padding ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px` : void 0;
var FONT_FAMILY_SCHEMA = z.enum(FONT_FAMILY_NAMES).nullable().optional();

var HeadingPropsSchema = z.object({
  props: z.object({
    text: z.string().optional().nullable(),
    level: z.enum(["h1", "h2", "h3"]).optional().nullable(),
    format: z.enum(["html"]).optional().nullable() // denma: rich text, saved as HTML
  }).optional().nullable(),
  style: z.object({
    color: COLOR_SCHEMA,
    backgroundColor: COLOR_SCHEMA,
    fontFamily: FONT_FAMILY_SCHEMA,
    fontWeight: z.enum(["bold", "normal"]).optional().nullable(),
    textAlign: z.enum(["left", "center", "right"]).optional().nullable(),
    padding: PADDING_SCHEMA
  }).optional().nullable()
});
var HeadingPropsDefaults = {
  level: "h2",
  text: ""
};
function Heading({ props, style }) {
  var _a, _b, _c, _d, _e, _f;
  const level = (_a = props == null ? void 0 : props.level) != null ? _a : HeadingPropsDefaults.level;
  const text = (_b = props == null ? void 0 : props.text) != null ? _b : HeadingPropsDefaults.text;
  const hStyle = {
    color: (_c = style == null ? void 0 : style.color) != null ? _c : void 0,
    backgroundColor: (_d = style == null ? void 0 : style.backgroundColor) != null ? _d : void 0,
    fontWeight: (_e = style == null ? void 0 : style.fontWeight) != null ? _e : "bold",
    textAlign: (_f = style == null ? void 0 : style.textAlign) != null ? _f : void 0,
    margin: 0,
    fontFamily: getFontFamily(style == null ? void 0 : style.fontFamily),
    fontSize: getFontSize(level),
    padding: getPadding(style == null ? void 0 : style.padding)
  };
  if ((props == null ? void 0 : props.format) === "html") return React.createElement(level, { style: hStyle, dangerouslySetInnerHTML: { __html: sanitizer(text) } }); // denma: rich text
  switch (level) {
    case "h1":
      return /* @__PURE__ */ React.createElement("h1", { style: hStyle }, text);
    case "h2":
      return /* @__PURE__ */ React.createElement("h2", { style: hStyle }, text);
    case "h3":
      return /* @__PURE__ */ React.createElement("h3", { style: hStyle }, text);
  }
}
function getFontSize(level) {
  switch (level) {
    case "h1":
      return 32;
    case "h2":
      return 24;
    case "h3":
      return 20;
  }
}
export {
  getFontFamily, // denma: for the rich text heading editor
  getFontSize, // denma
  getPadding, // denma
  Heading,
  HeadingPropsDefaults,
  HeadingPropsSchema
};
