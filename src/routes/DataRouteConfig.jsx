import { PATH } from "../../config";
import { WEB_PAGES } from "./webPages";

let PathName = Object.keys(PATH);
console.log("PathName", PathName);
// PathName.splice(0, 1);

console.log("PathName", PathName);

export const INITIAL_VALUE = PathName.map((item) => {
  let Val = WEB_PAGES[item];
  console.log("Val", Val);

  if (item === "LOGIN") {
    return { path: PATH[item], page: <Val />, route: "PublicRoute" };
  } else if (item === "HOMEPAGE") {
    return { path: PATH[item], page: <Val />, route: "ModerateRoute" };
  }
  return { path: PATH[item], page: <Val />, route: "PrivateRoute" };
});
