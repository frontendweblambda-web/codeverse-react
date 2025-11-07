import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { LogOut } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/auth";

type LogoutProps = {
  menu?: boolean;
};
export default function Logout({ menu = true, ...rest }: LogoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout?.();
    navigate("/auth?redirect=" + location.pathname);
  };

  return menu ? (
    <DropdownMenuItem asChild color="red" {...rest}>
      <button onClick={handleLogout} type="button">
        <LogOut />
        Log out
      </button>
    </DropdownMenuItem>
  ) : (
    <button onClick={handleLogout} type="button">
      <LogOut />
      Log out
    </button>
  );
}
