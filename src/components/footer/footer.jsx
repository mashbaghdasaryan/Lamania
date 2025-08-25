import React from "react";
import styles from "./footer.module.css";
import Image from "next/image";

const Footer = () => {
  return (
    <div className={styles.container}>
      <div>Copyright © 2025 All rights reserved.</div>
      <div className={styles.socials}>
        <Image
          src="/1.png"
          className={styles.icon}
          width={15}
          height={15}
          alt="Facebook"
        />
        <Image
          src="/2.png"
          className={styles.icon}
          width={15}
          height={15}
          alt="Instagram"
        />
        <Image
          src="/3.png"
          className={styles.icon}
          width={15}
          height={15}
          alt="Twitter"
        />
        <Image
          src="/4.png"
          className={styles.icon}
          width={15}
          height={15}
          alt="YouTube"
        />
      </div>
    </div>
  );
};

export default Footer;
