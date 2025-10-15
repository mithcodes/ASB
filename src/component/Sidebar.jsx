


"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/about", label: "About ASB" },
    { href: "about/asb", label: "ASB Philosophy" },
    { href: "about/legacy", label: "Our Legacy" },
    { href: "/management", label: "Management" },
    { href: "about/council", label: "Governing Council" },
    { href: "/affiliations", label: "Affiliations & Approvals" },
    
    { href: "/partnership", label: "Alliance & Partnerships" },
   
    // { href: "/membership", label: "CSI Membership" },
    { href: "about/governance", label: "E-Governance Policy" },
    { href: "about/audit", label: "Green Audit Report" },
    { href: "about/ssr", label: "NAAC-ASB-SSR" },
    { href: "/disclosure", label: "Mandatory Disclosure" },
    { href: "/director", label: "Director's Message" },
    { href: "/governor", label: "Governer" },
  ];

  return (
    <aside className="h-[450px] w-[250px]  border-l-4 p-6 border-blue-500">
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`block pl-3 border-l-4 transition ${
                pathname === link.href
                  ? "text-blue-600 font-medium border-blue-600"
                  : "text-gray-700 border-transparent hover:text-blue-500 hover:border-blue-500"
              }`}
            >
              
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;
