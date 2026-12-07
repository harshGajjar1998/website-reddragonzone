import Image from "next/image";
import Link from "next/link";
import type { MegaMenu as MegaMenuData, MegaMenuTile } from "@/data/navigation";

const label = "font-lexend-deca text-[20px] font-light leading-[1.2] text-white/70 transition-colors group-hover:text-white";

/** One category tile: the photo frame and the label stacked in a padded card (label above or below, as in the design). */
function Tile({
  tile,
  width,
  height,
  onNavigate,
}: {
  tile: MegaMenuTile;
  width: number;
  height: number;
  onNavigate: () => void;
}) {
  const img = tile.images[0];
  const labelFirst = tile.labelY < height / 2;
  const text = (
    <span className={`${label} relative shrink-0 ${tile.labelAlign === "left" ? "text-left" : "text-center"}`}>
      {tile.lines ? (
        <>
          {tile.lines[0]}
          <br />
          {tile.lines[1]}
        </>
      ) : (
        tile.label
      )}
    </span>
  );
  return (
    <Link
      href={tile.href}
      onClick={onNavigate}
      className={`group flex shrink-0 gap-2 overflow-hidden rounded-[16px] bg-charcoal p-4 transition-colors hover:bg-[#2a2a2a] ${
        labelFirst ? "flex-col" : "flex-col-reverse"
      }`}
      style={{ width, height }}
    >
      {text}
      {/* Photo frame: the rest of the tile; product photos always fit inside it */}
      <span className="relative min-h-0 flex-1">
        {img && (
          <Image
            src={img.src}
            alt=""
            fill
            sizes={`${width}px`}
            className={`pointer-events-none transition-transform duration-300 group-hover:scale-[1.03] ${
              img.fit === "cover" && img.rounded ? "rounded-[12px] object-cover" : "object-contain"
            }`}
          />
        )}
      </span>
    </Link>
  );
}

// API: dynamic data – mega menu content (via props)
/** Dark "By category" panel shown under the header (Figma frames Gaming / Office / Support). */
export default function MegaMenu({
  menu,
  id,
  open,
  onNavigate,
}: {
  menu: MegaMenuData;
  id: string;
  /** false while the panel fades out after closing */
  open: boolean;
  /** Tile clicked – close the panel right away so the next page isn't hidden behind it */
  onNavigate: () => void;
}) {
  const widths = Array.isArray(menu.tileWidth) ? menu.tileWidth : [menu.tileWidth];

  return (
    <div
      id={id}
      inert={!open}
      className={`absolute inset-x-0 top-full overflow-clip bg-graphite shadow-[0_20px_28px_rgba(0,0,0,0.25)] transition-[opacity,translate,visibility] duration-300 ease-out starting:-translate-y-2 starting:opacity-0 motion-reduce:transition-none ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
      style={{ height: menu.height }}
    >
      <div className="page-frame h-full px-[120px]" style={{ paddingTop: menu.headingTop }}>
        <p className="font-lexend-giga text-[24px] leading-[1.2] text-white">By category</p>
        <ul
          className="grid gap-4"
          style={{ marginTop: menu.gridTop - menu.headingTop - 29, gridTemplateColumns: `repeat(${menu.columns}, max-content)` }}
        >
          {menu.tiles.map((tile, i) => (
            <li key={tile.label}>
              <Tile
                tile={tile}
                width={widths[(i % menu.columns) % widths.length]}
                height={menu.tileHeight}
                onNavigate={onNavigate}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
