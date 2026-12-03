import React from "react";
import { footerLinks } from "../../data/footer-content";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";

export const Footer = () => {
  const icons = { FaLinkedin, FaGithub, FaYoutube };
  return (
    <div className="w-full border border-gray-200 flex flex-col gap-y-4 p-4 rounded-lg bg-white">
      <div className="flex justify-between md:flex-row gap-2 flex-col">
        <div className="text-lg font-bold">{footerLinks.brand}</div>
        <div className="text-sm">{footerLinks.tagline}</div>
      </div>
      <div className="h-px border border-gray-200"></div>
      <div className="grid lg:grid-cols-4 min-[400px]:grid-cols-2 grid-cols-1 gap-2">
        <div className="flex flex-col">
          <div className="font-semibold">About</div>
          <div className="flex flex-col">
            {footerLinks.shop.map((li) => (
              <Link
                className="text-sm text-gray-500"
                key={li.name}
                to={li.path}
              >
                {li.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          <div className="font-semibold">Customer Service</div>
          <div className="flex flex-col">
            {footerLinks.customerService.map((li) => (
              <Link
                className="text-sm text-gray-500"
                key={li.name}
                to={li.path}
              >
                {li.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          <div className="font-semibold">My shopping</div>
          <div className="flex flex-col">
            {footerLinks.myShopping.map((li) => (
              <Link
                className="text-sm text-gray-500"
                key={li.name}
                to={li.path}
              >
                {li.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          <div className="font-semibold">Follow Us</div>
          <div className="flex gap-2">
            {footerLinks.socialLinks.map((li) => {
              const Icon = icons[li.icon];
              return (
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={li.name}
                  key={li.name}
                  href={li.url}
                >
                  <Icon className="hover:scale-110 transition ease-in duration-200" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
      <div className="h-px border border-gray-200"></div>
      <div className="flex justify-between sm:flex-row flex-col sm:text-start text-center gap-2">
        <div>{footerLinks.copyright}</div>
        <div className="flex sm:justify-start justify-center gap-1 text-sm">
          {footerLinks.legal.map((li) => (
            <div key={li.name}>{li.name}</div>
          ))}
        </div>
      </div>
    </div>
  );
};
