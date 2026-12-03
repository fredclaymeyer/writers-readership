// @usewaypoint/block-html 0.0.3 (MIT, Waypoint), as published on npm.
import { FONT_FAMILY_NAMES, getFontFamily } from '../documents/blocks/helpers/fontFamily';
// src/index.tsx
import React from "react";
import { z } from "zod";
var FONT_FAMILY_SCHEMA = z.enum(FONT_FAMILY_NAMES).nullable().optional();

var COLOR_SCHEMA = z.string().regex(/^#[0-9a-fA-F]{6}$/).nullable().optional();
var PADDING_SCHEMA = z.object({
  top: z.number(),
  bottom: z.number(),
  right: z.number(),
  left: z.number()
}).optional().nullable();
var getPadding = (padding) => padding ? `${padding.top}px ${padding.right}px ${padding.bottom}px ${padding.left}px` : void 0;
var HtmlPropsSchema = z.object({
  style: z.object({
    color: COLOR_SCHEMA,
    backgroundColor: COLOR_SCHEMA,
    fontFamily: FONT_FAMILY_SCHEMA,
    fontSize: z.number().min(0).optional().nullable(),
    textAlign: z.enum(["left", "right", "center"]).optional().nullable(),
    padding: PADDING_SCHEMA
  }).optional().nullable(),
  props: z.object({
    contents: z.string().optional().nullable()
  }).optional().nullable()
});
function Html({ style, props }) {
  var _a, _b, _c, _d;
  const children = props == null ? void 0 : props.contents;
  const cssStyle = {
    color: (_a = style == null ? void 0 : style.color) != null ? _a : void 0,
    backgroundColor: (_b = style == null ? void 0 : style.backgroundColor) != null ? _b : void 0,
    fontFamily: getFontFamily(style == null ? void 0 : style.fontFamily),
    fontSize: (_c = style == null ? void 0 : style.fontSize) != null ? _c : void 0,
    textAlign: (_d = style == null ? void 0 : style.textAlign) != null ? _d : void 0,
    padding: getPadding(style == null ? void 0 : style.padding)
  };
  if (!children) {
    return /* @__PURE__ */ React.createElement("div", { style: cssStyle });
  }
  return /* @__PURE__ */ React.createElement("div", { style: cssStyle, dangerouslySetInnerHTML: { __html: children } });
}
export {
  Html,
  HtmlPropsSchema
};
