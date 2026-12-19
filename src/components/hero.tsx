import { Github, Gitlab } from "@boxicons/react";
import codeberg from "@/assets/icons/codeberg.svg";
import CardItem from "@/components/ui/card-items";

export const Hero = () => {
  const cardProps = {
    subTitle: "Software-Developer",
    title: "I'm Abenezer Wesenseged",
    desc: "a developer based in Addis Ababa, Ethiopia.",
  };

  return (
    <section id="Hero" className="flex mt-32 justify-between w-10/12">
      <div className="flex flex-col items-start space-y-6 w-full">
        <CardItem subTitle={cardProps.subTitle} title={cardProps.title} desc={cardProps.desc} />
        <div className="flex space-x-4 mt-4">
          <a href="https://github.com/wesenseged" target="_blank" rel="noopener noreferrer">
            <Github className="w-6 md:w-10 h-6 md:h-10 " />
          </a>

          <a href="https://invent.kde.org/wesenseged" target="_blank" rel="noopener noreferrer">
            <Gitlab className="w-6 md:w-10 h-6 md:h-10 " />
          </a>

          <a href="https://codeberg.org/wesenseged/" target="_blank" rel="noopener noreferrer">
            <img src={codeberg} alt="codeberg logo" className="w-6 md:w-10 h-6 md:h-10" />
          </a>
        </div>
      </div>
      <div className="hidden md:block md:w-69 border-4 lg:w-72 xl:w-80 h-full overflow-hidden rounded-[32%_68%_42%_58%/58%_35%_65%_42%]">
        <img src="no1.JPG" alt="character" className="w-full h-full object-cover" />
      </div>
    </section>
  );
};
