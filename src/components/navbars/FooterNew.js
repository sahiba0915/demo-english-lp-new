/* eslint-disable react/jsx-no-target-blank */

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import {
  faFacebookF,
  faInstagram,
  faLinkedin,
  faPinterest,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";

import React from "react";

const Footer = () => {
  const imgUrl =
    "https://s3.ap-south-1.amazonaws.com/cdn.clapingo.com/clapingoWeb";

  return (
    <footer className="footer bg-[#f8f9fa] text-gray-900 py-12 px-6 lg:px-28 text-left">
      <div className="container mx-auto">
        <div className="flex flex-col justify-between gap-4">
          {/* Section 1: Description */}
          <div>
            <div className="flex flex-column lg:flex-row items-center mb-4">
              <Image
                src={"/static/logoNew.webp"}
                alt="logo"
                className={`cursor-pointer w-[24px] h-[24px] lg:w-[48px] lg:h-[48px]`}
                width={24}
                height={24}
                loading="lazy"
              />
              <p
                className={`text-teal-400 py-auto origin-left opensans text-[24px] lg:text-[24px] font-bold `}
              >
                Clapingo
              </p>
            </div>
            <div className="flex mt-4 ml-4">
              <a
                className="w-10 hover:opacity-25 transition-all"
                href="https://www.facebook.com/clapingo/"
              >
                <FontAwesomeIcon icon={faFacebookF} />
              </a>
              <a
                className="w-10 hover:opacity-25 transition-all"
                href="https://www.instagram.com/clapingo/"
              >
                <FontAwesomeIcon icon={faInstagram} />
              </a>
              <a
                className="w-10 hover:opacity-25 transition-all"
                href="https://www.linkedin.com/company/clapingo/?originalSubdomain=in"
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
              <a
                className="w-10 hover:opacity-25 transition-all"
                href="https://twitter.com/clapingo2020"
              >
                <FontAwesomeIcon icon={faTwitter} />
              </a>
              <a
                className="w-10 hover:opacity-25 transition-all"
                href="https://in.pinterest.com/clapingo/_created/"
              >
                <FontAwesomeIcon icon={faPinterest} />
              </a>
            </div>
            <div className="flex flex-col mt-4 ml-4">
              <a href="https://clapingo.com/privacy-policy">Privacy Policy</a>
            </div>
          </div>

        </div>
      </div>

      <div className="flex justify-center mt-8 text-sm">
        <div>
          <p className="footer-link">
            © 2025 Clapingo Education All rights reserved
          </p>
          <p className="footer-link text-center">Made with ❤️ in India.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
