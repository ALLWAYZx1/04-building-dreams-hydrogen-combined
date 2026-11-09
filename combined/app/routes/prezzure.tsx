import {redirect} from "react-router";

export function loader() {
  return redirect("/prezzure-ai", {status: 308});
}

export default function PrezzureRedirect() {
  return null;
}
