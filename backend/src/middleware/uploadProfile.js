import { uploadTo } from "./upload.js";

export const uploadProfileImages = uploadTo("profile").fields([
  { name: "avatar", maxCount: 1 },          // optional
  { name: "cccd_front", maxCount: 1 },      // required
  { name: "cccd_back", maxCount: 1 },       // required
  { name: "license_front", maxCount: 1 },   // required
  { name: "license_back", maxCount: 1 },    // required
]);