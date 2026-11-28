// @ts-check
import { appRoot } from "@prisma/composer";
import galleryService from "./service.mjs";

export default appRoot("gallery", ({ provision }) => {
  provision(galleryService);
});
