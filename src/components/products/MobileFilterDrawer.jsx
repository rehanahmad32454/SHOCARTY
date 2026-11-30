import React, { useRef } from "react";
import { ProductFilterForm } from "./ProductFilterForm";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import useOnClickOutside from "../../hooks/useOnClickOutside";

export const MobileFilterDrawer = ({ hide, setHide }) => {
  const MobileFilterDrawerRef = useRef(null);
  useOnClickOutside(MobileFilterDrawerRef, () => setHide(false));
  useLockBodyScroll(hide);
  return (
    <div
      className={`${hide ? "visible" : "hidden"} fixed inset-0 z-30 bg-black/40 sm:hidden`}
    >
      <div
        className={`${hide ? "translate-y-0" : "translate-y-full"} z-30 border border-gray-200 transition-transform duration-300 max-h-[85vh] fixed w-full bg-white bottom-0 rounded-lg p-2 overflow-y-auto`}
        ref={MobileFilterDrawerRef}
      >
        <ProductFilterForm setHide={setHide} />
      </div>
    </div>
  );
};
