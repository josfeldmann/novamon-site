import type { Metadata } from "next";
import { pageMetadata } from "@/app/components/data/PageMetadata";
import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import NavBar from "../components/ui/navbar";
import { Breadcrumbs } from "../components/ui/BreadCrumbs";
import AbilityButton from "../components/ui/AbilityButton";
import { MonsterDatabase } from "../components/data/MonsterDatabase";

export const metadata: Metadata = pageMetadata(
  "Abilities",
  "/abilities.html",
  "Every ability in Novamon and the Novamon that can have them."
);

export default function AbilitiesPage() {
  return (

     
    <div>
      <Breadcrumbs
                    items={[
                      {
                        label: "Home",
                        href: "/",
                      },
                      {
                        label: "Abilities",
                        href: "/abilities.html",
                      }
                    ]}
                  />
        <h1>Abilities</h1>

        <p>
          Abilities are traits that give Novamon special properties in battle. Novamon have one main ability that can be changed, and 1-2 passive abilities that are permanent.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {MonsterDatabase.getInstance()
            .getAllAbilities()
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((a) => (
              <AbilityButton key={a.key} data={a} />
            ))}
        </div>
    </div>

  );
}