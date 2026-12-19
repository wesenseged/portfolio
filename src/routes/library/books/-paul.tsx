import type { ReactNode } from "react";
import bookCover from "@/assets/books/Paul.jpg";

interface BookPost {
  slug: string;
  title: string;
  img: string;
  date: string;
  rating: string;
  content: ReactNode;
}

export const paul: BookPost = {
  slug: "paul",
  title: "Kidus Paulos - ቅዱስ ጳውሎስ",
  date: "12-18-26",
  rating: "5/5",
  img: bookCover,
  content: (
    <section className="font-anek space-y-4 text-lg">
      <img
        src={bookCover}
        alt="Book cover"
        className="float-right mb-4 w-40 h-40 md:w-64 md:h-64 object-contain"
      />
      <p>Probably the best book I've read so far.</p>
      <p>
        St. Paul was born in the year 5 A.D. in Tarsus in Asia Minor to Jewish parents from the
        tribe of Benjamin. His Hebrew name was Saul and his Roman name was Paul. He was raised as a
        zealous Pharisee and received his religious education in Jerusalem under Gamaliel, a teacher
        of the law.
      </p>
      <p>
        Before his conversion, Saul harshly persecuted Christians in Jerusalem and was consenting to
        the martyrdom of St. Stephen. He obtained letters from the chief priest to persecute
        Christians in Damascus, but on the way the Lord Christ manifested Himself to him and
        directed him to what he must do. He believed in the Lord Christ and was baptized by Ananias,
        bishop of Damascus.
      </p>
      <p>
        Sadly, this book is only available in Amharic, but i'm sure there are similar books out
        there.
      </p>
    </section>
  ),
};
