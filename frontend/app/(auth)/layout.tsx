import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { routes } from "@/lib/routes";
import friendsBand from "@/public/images/auth/friends-band.webp";
import meadow from "@/public/images/auth/meadow.webp";
import { FriendsScene } from "./_components/FriendsScene";
import { MEADOW_ID } from "./_components/meadowWind";

// Shared by /sign-in and /sign-up. A layout stays mounted between its pages,
// so switching forms swaps only the right side and the illustration never reloads.
export default async function AuthLayout({ children }: LayoutProps<"/">) {
  const t = await getTranslations("auth");

  return (
    // relative isolate: the meadow below is positioned against this wrapper and kept behind its content (-z-10).
    <div className="relative isolate flex min-h-screen flex-col">
      {/* relative z-10: keeps the logo and back link above the illustration when it is pulled up beside them. */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center xl:max-w-[clamp(72rem,40rem+40vw,80rem)] justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Logo />
        <Link
          href={routes.home}
          className="inline-flex min-h-11 items-center gap-2 text-[15px] text-body hover:text-ink"
        >
          {/* Arrow points "back", so it mirrors in right-to-left languages. */}
          <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          {/* On phones only the arrow shows; the label stays for screen readers. */}
          <span className="sr-only sm:not-sr-only">{t("backHome")}</span>
        </Link>
      </header>

      {/* From xl the art and the form get equal halves, so both grow together as the screen widens (a fixed-width form
          would stand still while the art grew around it). The gap between them grows too (about 4rem at 1280px, capped
          at 8rem), and the layout itself widens gradually (72rem at 1280px up to 80rem at 1600px), so the growing gap doesn't shrink either half. */}
      <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-6 px-4 pb-24 sm:px-6 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-12 lg:px-8 lg:pb-16 xl:grid-cols-2 xl:gap-[clamp(4rem,7vw-1.5rem,8rem)] xl:max-w-[clamp(72rem,40rem+40vw,80rem)]">
        {/* Phones and tablets: a short band around the two faces, so the form is reached without scrolling past a picture.
            Two columns start at laptop width (lg); on a tablet the side image would be squeezed to a thumbnail. */}
        <Image
          src={friendsBand}
          alt={t("imageAlt")}
          preload
          sizes="100vw"
          className="-mx-4 h-auto w-[calc(100%+2rem)] max-w-none sm:-mx-6 sm:w-[calc(100%+3rem)] lg:hidden"
        />
        {/* Laptops and up: the full portrait illustration beside the form, slightly wider than its column (it fades at the edges).
            From xl, where the column reaches full width, it's anchored to the bottom of the row so the art and the card end on
            the same line. The file's last 4% is a transparent fade, so it's moved down by that much: the visible flowers, not the
            image box, meet the card's bottom edge. Below xl the column is too narrow for that, so it stays centred, lifted 4%. */}
        <FriendsScene
          alt={t("imageAlt")}
          className="relative hidden aspect-[1122/1302] w-[112%] max-w-none -translate-y-[4%] justify-self-center lg:block xl:w-[118%] xl:translate-y-[4%] xl:self-end"
        />

        {/* On tablets the form stays at a comfortable reading width instead of stretching across the screen.
            A page whose panel opts into alignTop is lifted to the top of the row, level with the illustration. */}
        {/* From xl the card sits on the row's bottom like the art, so the two still end together when the art is the taller one. */}
        <div className="mx-auto w-full max-w-lg lg:max-w-none lg:has-[[data-align-top]]:self-start xl:self-end xl:has-[[data-align-top]]:self-start">
          {children}
        </div>
      </main>

      {/* A watercolour meadow behind the bottom of the page, full width at its natural shape: it gives the page
          a "ground", fills the empty sides on wide screens, and its faded top rises softly behind the content.
          min-h keeps the flowers visible on phones (the sides get cropped instead). Its height grows with the screen width,
          so it's capped at 27rem (it stops growing beyond ~1950px wide), and its top 15% fades out with a mask so the
          tallest leaf tips dissolve instead of being sliced off. The illustration's pale base is see-through, so where the
          meadow passes behind it the two blend into one meadow.
          It sways with the painting's grass, on the painting's clock (FriendsScene finds it by MEADOW_ID), leaning from its
          bottom edge. It's 2rem wider than the screen so the leaning sides never pull in from the edges, and the wrapper clips
          that overflow so the page can't scroll sideways. On phones the painting is hidden, so the strip stays still too. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 overflow-hidden">
        <Image
          id={MEADOW_ID}
          src={meadow}
          alt=""
          sizes="100vw"
          className="-mx-4 h-auto max-h-[27rem] min-h-40 w-[calc(100%+2rem)] max-w-none origin-bottom object-cover object-bottom select-none [mask-image:linear-gradient(to_top,black_85%,transparent)]"
        />
      </div>

      <footer className="mx-auto w-full max-w-6xl px-4 xl:max-w-[clamp(72rem,40rem+40vw,80rem)] sm:px-6 lg:px-8">
        {/* Body colour, not muted: the text sits on the meadow's soft haze, where muted grey is too faint. */}
        <p className="py-5 text-center text-sm text-body">{t("footer")}</p>
      </footer>
    </div>
  );
}
