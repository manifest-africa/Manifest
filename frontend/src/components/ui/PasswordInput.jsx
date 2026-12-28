import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import Input from "./Input.jsx";

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      labelAction={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-pressed={visible}
          className="flex items-center gap-1.5 text-[13px] leading-5 text-text-secondary hover:text-text-primary focus-visible:outline-2 focus-visible:outline-accent"
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          {visible ? "Hide" : "Show"}
        </button>
      }
    />
  );
}