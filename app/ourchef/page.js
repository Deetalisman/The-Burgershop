import Image from "next/image";

const chefs = [
  {
    image: "/t1.jpg",
    name: "Marcus Reid",
    role: "Kitchen Porter",
    bio: "Keeps every station spotless and stocked so service never slows down.",
  },
  {
    image: "/t2.jpg",
    name: "Elena Cross",
    role: "Executive Chef",
    bio: "Ten years perfecting the smash-burger technique behind our best sellers.",
  },
  {
    image: "/t3.jpg",
    name: "Tariq Osei",
    role: "Head Chef",
    bio: "Leads the grill and develops every new recipe on the menu.",
  },
];

function Ourchef() {
  return (
    <div className="text-center mt-20 px-16 lg:px-28">
      <h1 className="text-2xl lg:text-3xl font-bold leading-[3rem]">
        MEET OUR EXPERT
        <span className="text-red-600 ml-2">CHEF</span>
      </h1>
      <aside className="mt-10 flex flex-wrap justify-between">
        {chefs.map((chef) => (
          <div key={chef.name} className="w-[100%] md:w-[45%] lg:w-[30%]">
            <Image
              src={chef.image}
              className="rounded-lg mx-auto"
              height={200}
              width={280}
              alt={chef.name}
            />
            <aside className="px-4 lg:px-8 mt-5">
              <p className="text-[1.3rem] lg:text-2xl font-semibold">
                {chef.name}
              </p>
              <button className="bg-green-600 hover:bg-orange-600 mt-2 rounded-md text-[0.7rem] px-4 py-2 text-white">
                {chef.role}
              </button>
              <p className="text-[0.8rem] mt-2 text-gray-500">{chef.bio}</p>
            </aside>
          </div>
        ))}
      </aside>
    </div>
  );
}

export default Ourchef;
