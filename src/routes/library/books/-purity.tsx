import type { ReactNode } from "react";
import bookCover from "@/assets/books/purity.jpg";

interface BookPost {
  slug: string;
  title: string;
  img: string;
  date: string;
  rating: string;
  content: ReactNode;
}

export const purity: BookPost = {
  slug: "purity",
  title: "Purity",
  date: "09-16-26",
  rating: "5/5",
  img: bookCover,
  content: (
    <section className="font-anek space-y-4 text-lg">
      <img
        src={bookCover}
        alt="Book cover"
        className="float-right mb-4 w-40 h-40 md:w-64 md:h-64 object-contain"
      />
      <p>
        The concept of purity is one that has often raised questions regarding its true purpose and
        practicality in our society.
      </p>
      <p>Can one be truly pure in our world?</p>
      <p>Do I need to withdraw from the world in order to be pure?</p>
      <p>Does purity mean I'll lead a boring life?</p>
      <p>
        Fr Tadros Yacoub Malaty presents this text on purity, clarifying how the life of purity is
        ultimately a gift from God that allows us to be united with Christ. Learn how a life of
        purity is truly a life of interior freedom, whereby one can live in Christ and for Christ
        without the chains tying us to the world. The book includes both an examination of the
        concept of purity, as well as answers to common youth questions surrounding purity and the
        spiritual life.
      </p>
    </section>
  ),
};
