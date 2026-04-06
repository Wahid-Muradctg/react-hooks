import { useState, useEffect } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

function Password() {
  const [show, setShow] = useState(false);
  const [icon, setIcon] = useState(<FaRegEye />);
  

  useEffect(() => {
    setIcon(show ? <FaRegEyeSlash /> : <FaRegEye />)
  }, [show]);

  return (
    <div >
      <input style={{marginTop:"80px",padding:"10px"}} type={show ? "text" : "password"} />

      <button style={{padding:"10px"}} onClick={() => setShow(!show)}>
        {icon}
      </button>
    </div>
  );
}

export default Password;