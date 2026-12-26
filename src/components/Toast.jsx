import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

let notify = () => {};
export function toast(message) { notify(message); }

export function ToastContainer() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    notify = setMessage;
    return () => { notify = () => {}; };
  }, []);
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 2800);
    return () => clearTimeout(timer);
  }, [message]);
  if (!message) return null;
  return <div className="toast"><CheckCircle2 size={18}/>{message}</div>;
}
