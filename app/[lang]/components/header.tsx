"use client";

import Link from "next/link";
import styles from "./header.module.css";
import Image from "next/image";
import type { getDictionary } from "@/get-dictionary";
import LocaleSwitcher from "./locale-switcher";
import { useEffect } from "react";
import { headerAnimations } from "../lib/utils";
import { Locale } from "@/i18n-config";

export default function Header({
  dictionary,
  lang,
}: {
  dictionary: Awaited<ReturnType<typeof getDictionary>>["header"];
  lang: Locale;
}) {
  useEffect(() => {
    headerAnimations();
  }, []);

  return (
    <header className={styles.header}>
      <Link href={`/${lang}`} className={styles.logo}>
        <Image
          src="/casamentocool-logo-dark.svg"
          alt={dictionary.logoAltText}
          width={54}
          height={24}
          priority
        />
      </Link>
      <ul>
        <li>
          <Link href={`/${lang}#about`} scroll={true}>
            {dictionary.menu1}
          </Link>
        </li>
        <li>
          <Link href={`/${lang}#services`} scroll={true}>
            {dictionary.menu2}
          </Link>
        </li>
        <li>
          <Link href={`/${lang}#portfolio`} scroll={true}>
            {dictionary.menu3}
          </Link>
        </li>
        <li>
          <Link href={`/${lang}#team`} scroll={true}>
            {dictionary.menu4}
          </Link>
        </li>
        <li>
          <Link href={`/${lang}#packs`} scroll={true}>
            {dictionary.menu5}
          </Link>
        </li>
        <li>
          <Link href={`/${lang}#contacts`} scroll={true}>
            {dictionary.menu6}
          </Link>
        </li>
      </ul>
      <LocaleSwitcher />
    </header>
  );
}
