import { useState } from "react" 
import Header from "./Header"
import QrCode from "./Qrcode"
import Download from "./Download"



export default function App() {
  const [qrcode, setqrcode] = useState({"img" : "", "IsShown" : false})

  function handleSubmit (formData) {
    fetch(`https://api.qrserver.com/v1/create-qr-code/?size=288x288&data=${formData.get("value")}&color=fff&bgcolor=2c7dfa&qzone=8&format=jpeg`).
    then(res => (
      setqrcode((prev) => {return{...prev, "img": res.url,"IsShown" : true}})))
  }


  return (
    <>
      <main className="main-wrapper">
        <div className="component-wrapper">
          <Header handleSubmit={handleSubmit}/>
          {qrcode.IsShown && <QrCode Url={qrcode.img} />}
          {qrcode.IsShown && <Download Url={qrcode.img}/>}

        </div>
      </main>
    </>
  )
}
 
