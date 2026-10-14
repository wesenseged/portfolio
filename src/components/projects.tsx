import buug from "@/assets/icons/buug.png";
import calendar from "@/assets/icons/calendar-alt-2.svg";
import cpp from "@/assets/icons/cpp.svg";
import hono from "@/assets/icons/hono-js.svg";
import olama from "@/assets/icons/ollama.png";
import qt from "@/assets/icons/qt.png";
import react from "@/assets/icons/react.svg";

import CardItem from "@/components/ui/card-items";
import { ExpandableCardDemo } from "@/components/ui/expandable-card-demo";

export const Projects = () => {
  const cards = [
    {
      title: "Buug",
      description:
        "Buug is a free app for task management, project planning, markdown writing, and progress tracking.",
      src: buug,
      ctaText: "Open",
      ctaLink: "https://buuug.netlify.app/",
      content: () => <div />,
      items: [
        {
          id: 1,
          name: "React",
          designation: "JavaScript framework",
          image: react,
        },
        {
          id: 2,
          name: "Hono",
          designation: "Web framework",
          image: hono,
        },
      ],
    },
    {
      title: "Pagume-Widget",
      description: "This plasmoid displays the current date in Ethiopian Calendar.",
      src: calendar,
      ctaText: "Open",
      ctaLink: "https://github.com/wesenseged/pagume-widget",
      content: () => <div />,
      items: [
        {
          id: 1,
          name: "Qt",
          designation: "UI framework",
          image: qt,
        },
        {
          id: 2,
          name: "C++",
          designation: "Programming language",
          image: cpp,
        },
      ],
    },
    {
      title: "AI-Chat",
      description:
        "A real-time AI-powered chat app with authentication and multi-provider AI support.",
      src: olama,
      ctaText: "Open",
      ctaLink: "https://ai-chat-zeta-eight.vercel.app/",
      content: () => <div />,
      items: [
        {
          id: 1,
          name: "React",
          designation: "JavaScript framework",
          image: react,
        },
      ],
    },
  ];

  const cardProps = {
    subTitle: "Projects",
    title: "MY-WORKS",
    desc: "Discover my portolio, where purposeful interfaces meet captivating design.",
  };

  return (
    <section className="flex flex-col mt-32 items-start ">
      <div className="flex flex-col items-start space-y-6">
        <CardItem subTitle={cardProps.subTitle} title={cardProps.title} desc={cardProps.desc} />
        <div className="flex items-center lg:items-start w-10/12 mt-10">
          <ExpandableCardDemo cards={cards} />
        </div>
      </div>
    </section>
  );
};
