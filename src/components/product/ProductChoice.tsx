"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { currentVersion, shownVersion, versionName, type GamingProduct } from "@/data/gaming";

type Choice = {
  /** Index of the picked version; null = the product itself */
  picked: number | null;
  setPicked: (i: number | null) => void;
  color: number;
  setColor: (i: number) => void;
  /** The visitor picked a colour (rather than seeing the first one) */
  colorPicked: boolean;
  setColorPicked: (on: boolean) => void;
};

const Context = createContext<Choice | null>(null);

/** Holds the picked version and colour, shared by the hero and the photos below it. */
export default function ProductChoice({ children }: { children: ReactNode }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [color, setColor] = useState(0);
  const [colorPicked, setColorPicked] = useState(false);
  return <Context value={{ picked, setPicked, color, setColor, colorPicked, setColorPicked }}>{children}</Context>;
}

export function useProductChoice() {
  const choice = useContext(Context);
  if (!choice) throw new Error("Wrap the product page's sections in <ProductChoice>");
  return choice;
}

/** The photos below the hero for what is picked: the colour's, else the version's, else the product's. */
export function useChosenPhotos(product: GamingProduct) {
  const { picked, color, colorPicked } = useProductChoice();
  const version = shownVersion(product, picked ?? currentVersion(product));
  const colour = colorPicked ? (version?.colors ?? product.colors)?.[color] : undefined;
  return {
    story: colour?.story ?? (version ? version.story : product.story) ?? [],
    cutouts: (colorPicked && color > 0 ? colour?.gallery : version ? (version.gallery ?? version.colors?.[0]?.gallery) : product.gallery) ?? [],
  };
}

/** The name of what is picked (the comparison table's "This product" column); outside a product page, the product's own. */
export function ChosenName({ product }: { product: Pick<GamingProduct, "slug" | "name" | "model" | "modules"> }) {
  const choice = useContext(Context);
  const version = choice ? shownVersion(product, choice.picked ?? currentVersion(product)) : undefined;
  return <>{version ? versionName(product, version) : product.name}</>;
}
