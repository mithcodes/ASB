// "use client"; // client component, hook safe

// import { usePathname } from "next/navigation";
// import Sidebar from "./Sidebar";

// export default function SidebarWrapper({ children }) {
//   const pathName = usePathname();
//   const isHome = pathName === "/"; // Home page check

//   return (
//     <div className="flex">
//       {!isHome && <Sidebar />} {/* Home pe sidebar hide */}
//       <main className="flex-1 p-6">{children}</main>
//     </div>
//   );
// }
