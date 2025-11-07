import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { FieldLabel } from "./field";

type InputProps = React.ComponentProps<"input"> & {
  label?: string;
  error?: string;
  isPassword?: boolean;
};

function Input({
  error,
  label,
  className,
  name,
  type,
  isPassword,
  ...props
}: InputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="">
      {label && (
        <FieldLabel className="mb-1" htmlFor={name}>
          {label}
        </FieldLabel>
      )}
      <div
        className={cn(
          "file:text-foreground relative placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input w-full min-w-0 rounded-sm border bg-transparent  text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          error ? "ring-red-500" : "",
          className
        )}
      >
        <input
          type={visible ? "text" : type}
          data-slot="input"
          name={name}
          className={cn("w-full p-[10px] rounded-sm")}
          {...props}
        />
        {isPassword && (
          <button
            onClick={() => setVisible((prev) => !prev)}
            type="button"
            className="absolute right-2 top-0 bottom-0"
          >
            {visible ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
        )}
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

export { Input };
