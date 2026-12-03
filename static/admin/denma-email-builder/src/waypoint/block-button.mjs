// @usewaypoint/block-button 0.0.3 (MIT, Waypoint), as published on npm.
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
var ButtonPropsSchema = z.object({
  style: z.object({
    backgroundColor: COLOR_SCHEMA,
    fontSize: z.number().min(0).optional().nullable(),
    fontFamily: FONT_FAMILY_SCHEMA,
    fontWeight: z.enum(["bold", "normal"]).optional().nullable(),
    textAlign: z.enum(["left", "center", "right"]).optional().nullable(),
    padding: PADDING_SCHEMA
  }).optional().nullable(),
  props: z.object({
    buttonBackgroundColor: COLOR_SCHEMA,
    buttonStyle: z.enum(["rectangle", "pill", "rounded"]).optional().nullable(),
    buttonTextColor: COLOR_SCHEMA,
    fullWidth: z.boolean().optional().nullable(),
    size: z.enum(["x-small", "small", "large", "medium"]).optional().nullable(),
    text: z.string().optional().nullable(),
    url: z.string().optional().nullable()
  }).optional().nullable()
});
function getRoundedCorners(props) {
  var _a;
  const buttonStyle = (_a = props == null ? void 0 : props.buttonStyle) != null ? _a : ButtonPropsDefaults.buttonStyle;
  switch (buttonStyle) {
    case "rectangle":
      return void 0;
    case "pill":
      return 64;
    case "rounded":
    default:
      return 4;
  }
}
function getButtonSizePadding(props) {
  var _a;
  const size = (_a = props == null ? void 0 : props.size) != null ? _a : ButtonPropsDefaults.size;
  switch (size) {
    case "x-small":
      return [4, 8];
    case "small":
      return [8, 12];
    case "large":
      return [16, 32];
    case "medium":
    default:
      return [12, 20];
  }
}
var ButtonPropsDefaults = {
  text: "",
  url: "",
  fullWidth: false,
  size: "medium",
  buttonStyle: "rounded",
  buttonTextColor: "#FFFFFF",
  buttonBackgroundColor: "#999999"
};
function Button({ style, props }) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i;
  const text = (_a = props == null ? void 0 : props.text) != null ? _a : ButtonPropsDefaults.text;
  const url = (_b = props == null ? void 0 : props.url) != null ? _b : ButtonPropsDefaults.url;
  const fullWidth = (_c = props == null ? void 0 : props.fullWidth) != null ? _c : ButtonPropsDefaults.fullWidth;
  const buttonTextColor = (_d = props == null ? void 0 : props.buttonTextColor) != null ? _d : ButtonPropsDefaults.buttonTextColor;
  const buttonBackgroundColor = (_e = props == null ? void 0 : props.buttonBackgroundColor) != null ? _e : ButtonPropsDefaults.buttonBackgroundColor;
  const padding = getButtonSizePadding(props);
  const textRaise = padding[1] * 2 * 3 / 4;
  const wrapperStyle = {
    backgroundColor: (_f = style == null ? void 0 : style.backgroundColor) != null ? _f : void 0,
    textAlign: (_g = style == null ? void 0 : style.textAlign) != null ? _g : void 0,
    padding: getPadding(style == null ? void 0 : style.padding)
  };
  const linkStyle = {
    color: buttonTextColor,
    fontSize: (_h = style == null ? void 0 : style.fontSize) != null ? _h : 16,
    fontFamily: getFontFamily(style == null ? void 0 : style.fontFamily),
    fontWeight: (_i = style == null ? void 0 : style.fontWeight) != null ? _i : "bold",
    backgroundColor: buttonBackgroundColor,
    borderRadius: getRoundedCorners(props),
    display: fullWidth ? "block" : "inline-block",
    padding: `${padding[0]}px ${padding[1]}px`,
    textDecoration: "none"
  };
  return /* @__PURE__ */ React.createElement("div", { style: wrapperStyle }, /* @__PURE__ */ React.createElement("a", { href: url, style: linkStyle, target: "_blank" }, /* @__PURE__ */ React.createElement(
    "span",
    {
      dangerouslySetInnerHTML: {
        __html: `<!--[if mso]><i style="letter-spacing: ${padding[1]}px;mso-font-width:-100%;mso-text-raise:${textRaise}" hidden>&nbsp;</i><![endif]-->`
      }
    }
  ), /* @__PURE__ */ React.createElement("span", null, text), /* @__PURE__ */ React.createElement(
    "span",
    {
      dangerouslySetInnerHTML: {
        __html: `<!--[if mso]><i style="letter-spacing: ${padding[1]}px;mso-font-width:-100%" hidden>&nbsp;</i><![endif]-->`
      }
    }
  )));
}
export {
  Button,
  ButtonPropsDefaults,
  ButtonPropsSchema
};
