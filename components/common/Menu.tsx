import {
  CircuitBoard,
  FileQuestion,
  LucideIcon,
  ShipWheel,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import { RouteUnion, useFrame } from "../farcaster-provider";
type MenuButton = {
  name: string;
  icon: LucideIcon;
  route: RouteUnion;
};

const menus: MenuButton[] = [
  {
    name: "Spin",
    icon: ShipWheel,
    route: "spin",
  },
  {
    name: "QUiz",
    icon: FileQuestion,
    route: "quiz",
  },
  {
    name: "Leaderboard",
    icon: CircuitBoard,
    route: "leaderboard",
  },
  {
    name: "Profile",
    icon: UserIcon,
    route: "profile",
  },
];

function MenuButton({ name, icon, route }: MenuButton) {
  const { setRoute } = useFrame();

  return (
    <button
      onClick={() => setRoute(route)}
      className="flex flex-col items-center justify-center gap-1 flex-1 py-2"
    >
      <ShipWheel
        className="bg-indigo-400/80 shadow-md backdrop-blur-md p-1 h-9 w-9 rounded-md transform hover:scale-[1.1] duration-300"
        size={24}
      />
      <span className="text-xs">{name}</span>
    </button>
  );
}

export function Menu() {
  return (
    <nav className="w-full fixed bottom-0 ">
      <div className="flex justify-between bg-indigo-800/50 backdrop-blur-md shadow-md  rounded-t-3xl">
        {menus.map((menu) => (
          <MenuButton
            key={menu.route}
            name={menu.name}
            icon={menu.icon}
            route={menu.route}
          />
        ))}
      </div>
    </nav>
  );
}
