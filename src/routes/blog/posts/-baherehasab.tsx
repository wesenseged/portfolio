import type { ReactNode } from "react";

interface BlogPost {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: ReactNode;
}

export const baherehasab: BlogPost = {
  slug: "baherehasab",
  title: "Sea of Ideas (ባሕረ ሃሳብ)",
  date: "10-05-2026",
  excerpt:
    "Unlike my other blog posts, this one is a little different. A couple of days ago, I wrote a simple program in Zig to calculate...",
  content: (
    <div className="font-anek text-lg space-y-6">
      <div className="space-y-10 text-lg leading-8">
        <p>
          Unlike my other blog posts, this one is a little different. A couple of days ago, I wrote
          a simple program in Zig to calculate dates using an Ethiopian Orthodox calendar system.
          You can find
          <a
            href="https://codeberg.org/wesenseged/bahre-hasab"
            className="text-[#7e54ff] underline mx-1 font-anek"
          >
            Bahire Hasab source codee
          </a>
          .
        </p>

        <p>
          That being said, let me walk you through an interesting calendrical system known as
          <strong>Bahire Hasab</strong>, which translates to "Sea of Ideas." It is used by the
          Ethiopian Orthodox Tewahedo Church to calculate the dates of religious festivals, fasting
          periods, and feast days.
        </p>

        <p>
          Before diving into the calculations, let's look at the cycles that form the foundation of
          this system.
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">The Cycles of Bahire Hasab</h2>

          <p>
            Bahire Hasab uses several recurring cycles to organize time and determine the dates of
            movable religious observances.
          </p>

          <ol className="list-decimal space-y-3 pl-6">
            <li>
              <strong>Cycle of the Day:</strong> The seven-day week, running from Sunday to
              Saturday.
            </li>
            <li>
              <strong>Cycle of the Month:</strong> A solar month is approximately 30 days, while a
              lunar month alternates between approximately 29 and 30 days.
            </li>
            <li>
              <strong>Cycle of the Year:</strong> A solar year is approximately 365 days, while a
              lunar year is approximately 354 days.
            </li>
            <li>
              <strong>Metonic Cycle:</strong> A period of 19 years, used to relate lunar months to
              solar years.
            </li>
            <li>
              <strong>Solar Cycle:</strong> A period of 28 years used in calendar calculations.
            </li>
            <li>
              <strong>Cycle of Mahtem:</strong> A period of 76 years.
            </li>
            <li>
              <strong>Great Easter Cycle:</strong> A period of 532 years, obtained by multiplying
              the Metonic and solar cycles:
              <div className="my-2 rounded-lg bg-neutral-100 p-4 text-center dark:bg-neutral-800">
                19 × 28 = 532 years
              </div>
            </li>
          </ol>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">1. Wengelawi</h2>

          <p>
            Wengelawi identifies the Evangelist associated with an Ethiopian calendar year. There
            are four possible results, corresponding to the four Evangelists: John, Matthew, Mark,
            and Luke.
          </p>

          <p>The calculation is:</p>

          <div className="rounded-lg bg-neutral-100 p-4 text-center font-mono dark:bg-neutral-800">
            Wengelawi = Amete Alem mod 4
          </div>

          <p>The remainder determines the corresponding Evangelist:</p>

          <ul className="list-disc space-y-2 pl-6">
            <li>Remainder 0: John</li>
            <li>Remainder 1: Matthew</li>
            <li>Remainder 2: Mark</li>
            <li>Remainder 3: Luke</li>
          </ul>

          <h3 className="text-xl font-semibold">Example</h3>

          <p>
            Consider Ethiopian year 2019. Using 5500 as the epoch offset in this example, we obtain:
          </p>

          <div className="space-y-2 rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>Amete Alem = 5500 + 2019</p>
            <p>Amete Alem = 7519</p>
            <p>7519 mod 4 = 3</p>
          </div>

          <p>The remainder is 3, so the result is the Era of Luke.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">2. Wenber (Chair)</h2>

          <p>
            Wenber is an important value in the Bahire Hasab system. It is calculated using the
            remainder of the year within the larger calendar cycles.
          </p>

          <p>The calculation proceeds in four steps:</p>

          <div className="space-y-3 rounded-lg bg-neutral-100 p-4 font-mono text-sm sm:text-base dark:bg-neutral-800">
            <p>Abiy Kemer = Amete Alem mod 532</p>
            <p>Maikel Kemer = Abiy Kemer mod 76</p>
            <p>Nius Kemer = Maikel Kemer mod 19</p>
            <p>Wenber = Nius Kemer - 1</p>
          </div>

          <h3 className="text-xl font-semibold">Example</h3>

          <p>Using Amete Alem = 7519:</p>

          <div className="space-y-2 rounded-lg bg-neutral-100 p-4 font-mono text-sm sm:text-base dark:bg-neutral-800">
            <p>Abiy Kemer = 7519 mod 532 = 71</p>
            <p>Maikel Kemer = 71 mod 76 = 71</p>
            <p>Nius Kemer = 71 mod 19 = 14</p>
            <p>Wenber = 14 - 1 = 13</p>
          </div>

          <p>Therefore, Wenber is 13.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">3. Abeqte</h2>

          <p>
            Abeqte is calculated from Wenber. It is used in determining the timing of Easter-related
            observances.
          </p>

          <div className="rounded-lg bg-neutral-100 p-4 text-center font-mono dark:bg-neutral-800">
            Abeqte = (Wenber × 11) mod 30
          </div>

          <h3 className="text-xl font-semibold">Example</h3>

          <p>Using Wenber = 13:</p>

          <div className="space-y-2 rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>Abeqte = (13 × 11) mod 30</p>
            <p>Abeqte = 143 mod 30</p>
            <p>Abeqte = 23</p>
          </div>

          <p>The result is Abeqte 23.</p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">4. Metqe</h2>

          <p>
            Metqe is one of the key values used in Bahire Hasab to determine the date of Nenewe and,
            subsequently, other movable fasting periods and feast days.
          </p>

          <p>First, calculate Metqe using Wenber:</p>

          <div className="rounded-lg bg-neutral-100 p-4 text-center font-mono dark:bg-neutral-800">
            Metqe = (Wenber × 19) mod 30
          </div>

          <h3 className="text-xl font-semibold">Example</h3>

          <p>Using the Wenber value calculated earlier, 13:</p>

          <div className="space-y-2 rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>Metqe = (13 × 19) mod 30</p>
            <p>Metqe = 247 mod 30</p>
            <p>Metqe = 7</p>
          </div>

          <p>
            The result is 7. However, Metqe is not just a day number: its position in the Ethiopian
            calendar also matters. In my implementation, I calculate its month and day separately.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">5. Tewsaq</h2>

          <p>
            Tewsaq is used together with Metqe to determine the date of Nenewe. In my
            implementation, the calculation begins by determining the weekday associated with Metqe.
          </p>

          <p>First, calculate the weekday of Meskerem 1:</p>

          <div className="rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>M = Amete Alem</p>
            <p>R = floor(M / 4)</p>
            <p>Meskerem 1 = (M + R) mod 7</p>
          </div>

          <p>
            The implementation then calculates the weekday associated with Metqe using its day and
            the Metqe month adjustment.
          </p>

          <p>The weekday index is used to select a Tewsaq value from the following table:</p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">Weekday</th>
                  <th className="p-2">Tewsaq</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Saturday", 6],
                  ["Sunday", 5],
                  ["Monday", 4],
                  ["Tusday", 3],
                  ["Wednsday", 2],
                  ["Thurday", 8],
                  ["Friday", 7],
                ].map(([day, value]) => (
                  <tr key={day} className="border-b">
                    <td className="p-2">{day}</td>
                    <td className="p-2">{value} days</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            The weekday index in this table follows the order used by the program, so it should not
            automatically be interpreted as the usual Monday-to-Sunday order.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">6. Meskerem 1 and Mebaja Hamer</h2>

          <p>
            Meskerem 1 establishes the weekday reference used in the calendar calculation. To
            determine it, first calculate Amete Alem by adding the Ethiopian year to Zemen, then
            calculate Metene Rabit using integer division by 4.
          </p>

          <div className="rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>M = Ethiopian Year + Zemen</p>
            <p>R = floor(M / 4)</p>
            <p>Meskerem 1 = (M + R) mod 7</p>
          </div>

          <h3 className="text-xl font-semibold">Example: Ethiopian Year 2019</h3>

          <p>Using Zemen = 5500:</p>

          <div className="space-y-2 rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>M = 2019 + 5500 = 7519</p>
            <p>R = floor(7519 / 4) = 1879</p>
            <p>Meskerem 1 = (7519 + 1879) mod 7</p>
            <p>Meskerem 1 = 9398 mod 7</p>
            <p>Meskerem 1 = 4</p>
            <p className="pt-2 font-semibold text-indigo-600 dark:text-indigo-400">
              Result: Friday
            </p>
          </div>

          <p>
            The result is used as an index in the weekday array, where Monday is index 0 and Sunday
            is index 6. Therefore, index 4 corresponds to Friday.
          </p>

          <h3 className="pt-4 text-xl font-semibold">Calculating Mebaja Hamer</h3>

          <p>
            Once Metqe and Tewsaq have been calculated, their day values are combined to obtain
            Mebaja Hamer.
          </p>

          <div className="rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>Sum = Metqe day + Tewsaq day</p>
            <p>Mebaja Hamer = Sum mod 30, if Sum &gt; 30</p>
            <p>Mebaja Hamer = Sum, otherwise</p>
          </div>

          <h3 className="text-xl font-semibold">Example</h3>

          <p>
            Using the values calculated earlier for Ethiopian year 2019, Metqe day is 7 and Tewsaq
            day is 8.
          </p>

          <div className="space-y-2 rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>Metqe day = 7</p>
            <p>Tewsaq day = 8</p>
            <p>Sum = 7 + 8 = 15</p>
            <p>Mebaja Hamer = 15</p>
            <p className="pt-2 font-semibold text-indigo-600 dark:text-indigo-400">Result: 15</p>
          </div>

          <p>
            Since the sum is less than 30, no modulo operation is necessary. Therefore, Mebaja Hamer
            is 15.
          </p>

          <p>
            This value is then used to determine the day of Nenewe. The month is selected according
            to the conditions in the calendar calculation.
          </p>

          <aside className="rounded-lg border border-neutral-200 p-4 dark:border-neutral-700">
            <h3 className="mb-2 font-semibold">Note</h3>
            <p className="text-sm leading-6 text-neutral-600 dark:text-neutral-400">
              Weekday calculations use zero-based indexing. The remainder from the modulo operation
              is treated as an index into the weekday array, not as a Tewsaq value. Mebaja Hamer is
              a separate calculation based on the Metqe and Tewsaq day values.
            </p>
          </aside>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">7. Nenewe</h2>

          <p>
            Nenewe is the starting point for calculating several movable fasting periods and feast
            days. Its date is determined using Mebaja Hamer and the weekday calculations in Bahire
            Hasab. Once Nenewe has been calculated, the dates of the other movable feasts can be
            obtained by adding their respective day offsets.
          </p>

          <h3 className="text-xl font-semibold">Nenewe Calculation Example</h3>

          <p>Using the values calculated earlier for Ethiopian year 2019:</p>

          <div className="space-y-2 rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>Metqe day = 7</p>
            <p>Tewsaq day = 8</p>
            <p>Mebaja Hamer = 7 + 8 = 15</p>
            <p className="pt-2">Nenewe = Yekatit 15</p>
            <p className="font-semibold text-indigo-600 dark:text-indigo-400">Result: Yekatit 15</p>
          </div>

          <p>
            In this example, Mebaja Hamer is 15, and the calendar calculation determines Nenewe as
            Yekatit 15. The exact month and day are determined by the Bahire Hasab rules and the
            implementation's weekday conditions.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">8. Calculating the Fasting Periods and Feast Days</h2>

          <p>
            Now that we have calculated Nenewe, we can determine the dates of the other movable
            fasting periods and feast days. Instead of calculating each date independently, Bahire
            Hasab uses Nenewe as a starting point and applies a specific day offset to each
            observance.
          </p>

          <p>
            In my Zig implementation, Nenewe is calculated once and reused for all the movable
            feasts. This avoids duplicate calculations and keeps the implementation consistent.
          </p>

          <h3 className="text-xl font-semibold">Feast Days and Their Offsets</h3>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">Observance</th>
                  <th className="p-2">Offset</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Abiy Tsom", 14],
                  ["Debre Zeyit", 41],
                  ["Hosahna", 62],
                  ["Siqlet", 67],
                  ["Tinsae", 69],
                  ["Rikbe Kahenat", 93],
                  ["Tsiret", 108],
                  ["Peraklitos", 118],
                  ["Tsome Hawaryat", 119],
                  ["Tseme Dihnet", 121],
                ].map(([name, offset]) => (
                  <tr key={name} className="border-b">
                    <td className="p-2">{name}</td>
                    <td className="p-2">{offset} days</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            After determining Nenewe, the other movable feasts can be calculated by adding their
            predefined offsets to the Nenewe date. For example, Abiy Tsom is 14 days after Nenewe.
          </p>

          <div className="space-y-2 rounded-lg bg-neutral-100 p-4 font-mono dark:bg-neutral-800">
            <p>Nenewe = Yekatit 15</p>
            <p>Abiy Tsom offset = 14 days</p>
            <p>Abiy Tsom = Yekatit 15 + 14 days</p>
            <p className="font-semibold text-indigo-600 dark:text-indigo-400">Result: Yekatit 29</p>
          </div>

          <h3 className="text-xl font-semibold">Conclusion</h3>

          <p>
            What initially looks like a complicated collection of religious calendar dates becomes a
            sequence of calculations: determine the calendar cycles, calculate Wenber and Metqe,
            find Nenewe, and use that date to derive the other movable observances.
          </p>

          <p>
            This project has been a practical way for me to learn Zig while exploring the
            mathematics behind the Ethiopian Orthodox calendar. You can explore the complete source
            code in my
            <a
              href="https://codeberg.org/wesenseged/bahre-hasab"
              className="text-[#7e54ff] underline mx-1 font-anek"
            >
              Bahire Hasab repository
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  ),
};
