import ultracite from "ultracite/oxfmt";

export default {
  ...ultracite,
  ignorePatterns: [...ultracite.ignorePatterns, "dist"],
};
