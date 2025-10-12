export default function Testimonials() {
  const Testimonials = [
    {
      name: "Bonnie Green",
      role: "Developer at Random AI",
      img: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=50",
      title: "Very easy this was to integrate",
      text: "If you care for your time, I hands down would go with this.",
    },
    {
      name: "Roberta Casas",
      role: "Lead designer at Random",
      img: "https://images.unsplash.com/photo-1525085475165-c6808cdb005e?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=50",
      title: "Solid foundation for any project",
      text: "Designing with Figma components that can be easily translated to the utility classes of Tailwind CSS is a huge timesaver!",
    },
    {
      name: "Jese Leos",
      role: "Software Engineer at Random",
      img: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=60",
      title: "Mindblowing workflow",
      text: "Aesthetically, the well designed components are beautiful and will undoubtedly level up your next application.",
    },
    {
      name: "Joseph McFall",
      role: "CTO at Random",
      img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=120&q=60",
      title: "Efficient Collaborating",
      text: "You have many examples that can be used to create a fast prototype for your team.",
    },
  ];

  return (
    <section className="my-20">
      <h1 className="text-2xl text-center font-semibold dark:text-slate-100 mb-5 underline underline-offset-8">
        Student About CodeBook
      </h1>
      <div className="grid gap-6 mb-8 rounded-lg border border-gray-200 shadow-sm dark:border-gray-700 md:mb-12 md:grid-cols-2">
        {Testimonials.map((testimonial, index) => (
          <figure
            key={index}
            className="flex flex-col justify-between items-center text-center bg-white border dark:bg-gray-750 dark:border-gray-700 p-8 min-h-[270px] w-full md:h-[270px] rounded-lg"
          >
            <blockquote className="mx-auto mb-4 max-w-2xl text-gray-500 lg:mb-8 dark:text-gray-400">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white pb-4">
                {testimonial.title}
              </h3>
              <p className="my-4 font-light quote-text">{testimonial.text}</p>
            </blockquote>
            <figcaption className="flex justify-center items-center space-x-3">
              <img
                className="w-9 h-9 rounded-full"
                src={testimonial.img}
                alt={testimonial.name}
              />
              <div className="space-y-0.5 font-medium dark:text-white text-left">
                <div>{testimonial.name}</div>
                <div className="text-sm font-light text-gray-500 dark:text-gray-400">
                  {testimonial.role}
                </div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
