"use client";

import { FEATURES, FeatureItem } from "@/constants/features";

function FeatureCard({
  icon: Icon,
  title,
  description,
  targetId,
}: FeatureItem) {
  const handleClick = () => {
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className="bg-[#4A2620] hover:bg-[#5A2E26] rounded-xl px-8 py-8 flex flex-col gap-6 text-white w-full h-full transition group cursor-pointer"
      onClick={handleClick}
    >
      <div className="bg-white/10 p-4 rounded-full w-fit text-3xl text-[#FFFFFF14] group-hover:text-[#FF6600] transition">
        <Icon />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <div className="flex-1">
        <p className="text-base text-gray-300 line-clamp-3">{description}</p>
      </div>
    </div>
  );
}

export default function FeatureSection() {
  return (
    <section className="bg-[#3B1E16] py-16">
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
        {FEATURES.map((item, index) => (
          <FeatureCard
            key={index}
            icon={item.icon}
            title={item.title}
            description={item.description}
            targetId={item.targetId}
          />
        ))}
      </div>
    </section>
  );
}
