import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { debounce } from "../../utils/debounce";
import { useSearchParams } from "react-router-dom";

export const SearchBar = ({
  IoSearch,
  FaTimes,
  name,
  search,
  setUrl,
  placeholder,
  borderColor,
}) => {
  const { register, setValue } = useForm({
    defaultValues: {
      [name]: search || "",
    },
  });

  const [_, setSearchParams] = useSearchParams();
  const searchProducts = debounce((value) => {
    setSearchParams(
      (params) => {
        if (value.trim()) {
          params.set(name, value);
        } else {
          params.delete(name);
        }
        if (setUrl) params.set("page", "1");
        return params;
      },
      {
        replace: true,
      },
    );
  }, 500);

  return (
    <div className="w-full">
      <form className="relative w-full" onSubmit={(e) => e.preventDefault()}>
        <input
          autoComplete="off"
          {...register(name, {
            onChange: (e) => searchProducts(e.target.value),
          })}
          className={`w-full bg-white border border-gray-200 ${borderColor} outline-none p-2 pl-8 pr-8 rounded-lg`}
          placeholder={placeholder}
        ></input>
        <IoSearch className="absolute -translate-y-1/2 top-1/2 left-2 text-gray-400" />
        {search?.length > 0 && (
          <button
            className="absolute cursor-pointer top-1/2 -translate-y-1/2 right-2 bg-gray-100 rounded-full p-0.5 hover:bg-gray-200 transition-colors duration-200"
            onClick={() => {
              setSearchParams((params) => {
                params.delete(name);
                if (setUrl) params.set("page", "1");
                return params;
              });
              setValue(name, "");
            }}
          >
            <FaTimes className="text-gray-500" />
          </button>
        )}
      </form>
    </div>
  );
};
