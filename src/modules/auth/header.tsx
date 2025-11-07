import { GalleryVerticalEnd } from "lucide-react";
import { Link } from "react-router";

export default function AuthHeader() {
  return (
    <div className="flex justify-center gap-2 md:justify-start">
      <Link to="/" className="flex items-center gap-2 font-medium">
        <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
          <GalleryVerticalEnd className="size-4" />
        </div>
        Codeverse inc.
      </Link>
    </div>
  );
}
