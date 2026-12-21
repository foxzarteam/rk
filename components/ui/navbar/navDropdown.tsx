// package
import { useState } from "react";
import Link from "next/link";

// ui
import { NavDropdownProps, SubLinkProps } from "@/ui/navbar/definition";
import { DropdownIcon } from "@/ui/assets/svg";

export default function NavDropdown({ link }: { link: NavDropdownProps }) {
  const [dropdown, setDropdown] = useState<boolean>(false);

  return (
    <div
      onMouseOver={() => setDropdown(true)}
      onMouseLeave={() => setDropdown(false)}
      className="relative"
    >
      <button className="flex items-center gap-0.5">
        {link.name} <DropdownIcon className="h-[18px] w-[18px]" />
      </button>
      {dropdown && (
        <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4">
          <DropdownSubLinks subLinks={link.subLinks} />
        </div>
      )}
    </div>
  );
}

function DropdownSubLinks({ subLinks }: { subLinks?: SubLinkProps[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <ul className="grid w-[720px] max-w-[calc(100vw-32px)] grid-cols-3 gap-1 rounded-xl border border-[#E8ECEF] bg-white p-3 shadow-lg">
      {/* map subLinks */}
      {subLinks?.map((link, idx) => (
        <li key={link.path} className="relative">
          {/* check for nested sublinks */}
          {link.subLinks ? (
            <div onMouseLeave={() => setActiveIndex(null)}>
              <button
                onMouseOver={() => setActiveIndex(idx)}
                className="flex w-full items-center justify-between rounded-md px-4 py-2 font-inter text-sm text-[#141718] hover:bg-gray-200"
              >
                <span>{link.name}</span>
                <DropdownIcon className="h-[18px] w-[18px] -rotate-90" />
              </button>
              {activeIndex === idx && (
                <div className="absolute left-full top-0 pl-4">
                  <DropdownSubLinks subLinks={link.subLinks} />
                </div>
              )}
            </div>
          ) : (
            <Link
              href={link.path}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 font-inter text-sm text-[#141718] transition-colors hover:bg-[#F3F5F7] hover:text-[#0B3D91]"
            >
              {link.icon && (
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFDE21] text-[#0B3D91]">
                  <link.icon className="h-5 w-5" aria-hidden="true" />
                </span>
              )}
              <span>{link.name}</span>
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
