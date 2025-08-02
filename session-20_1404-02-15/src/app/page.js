import { headers } from "next/headers";
import { userAgent } from "next/server";
import DateComponent from "./components/dateComponent/DateComponent";

export default function Home() {

  let data = userAgent({headers: headers()});
  console.log(data);

  // https://blog.webdevsimplified.com/2022-07/react-folder-structure/
  
  return (
    <div>
      {
        data.isBot 
        ?
        <h1>You are a Google bot.</h1>
        : 
        <h1>You are a normal user.</h1>
      }
      <DateComponent />
    </div>
  );
}
