import type { ReactNode } from "react";
import bookCover from "@/assets/books/ims.jpg";

interface BookPost {
  slug: string;
  title: string;
  img: string;
  date: string;
  rating: string;
  content: ReactNode;
}

export const adultAndPurity: BookPost = {
  slug: "adultAndPurity",
  title: "Adult and Purity Life",
  date: "09-16-26",
  rating: "5/5",
  img: bookCover,
  content: (
    <section className="font-anek space-y-4 text-lg">
      <img
        src={bookCover}
        alt="Book cover"
        className="float-right mb-4 w-40 h-40 md:w-64 md:h-64 object-contain "
      />
      <p className="flex flex-col space-y-4">
        <p>This book is a translation of two books</p>
        <ol className="list-decimal ml-20">
          <li>
            <strong>Purity</strong> by Fr. Tadros Yacoub Malaty
          </li>
          <li>
            <strong>Youth and Pure Living</strong> by H.G. Bishop Moussa.
          </li>
        </ol>
        <p>I reviewed the first book in a previous review, and I found it amazing.</p>
        <p>
          If you find yourself struggling with your emotions, don't lose hope. Emotions are gifts
          from God. When they are sanctified, they can help you live a life in Christ. Purity does
          not mean eliminating these emotions from our lives; rather, it means sanctifying them and
          transforming their power from within, allowing them to lead us closer to God.
        </p>
      </p>
    </section>
  ),
};
