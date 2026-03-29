function Members() {
  const members = [
    { name: "Alberto Lauron", role: "Frontend Developer", image: "src/assets/imgs/member1.JPG" },
    { name: "Stephen Kelvin Abapo", role: "Backend Developer", image: "src/assets/imgs/member2.jpg" },
    { name: "Janz Axxl Sese", role: "Designer", image: "src/assets/imgs/member3.jpg" },
  ];

  return (
    <section id="members" className="flex justify-center items-center min-h-screen bg-[#04080F] py-20">
      <div className="w-full max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold mb-16">Our Team</h2>
        <div className="flex flex-wrap justify-center gap-12">
          {members.map((member, index) => (
            <div key={index} className="bg-gray-100 rounded-lg shadow-lg p-10 hover:scale-105 transition-transform w-72">
              <img
                src={member.image}
                alt={member.name}
                className="w-48 h-48 mx-auto rounded-full mb-6 object-cover"
              />
              <h3 className="text-3xl font-semibold mb-2">{member.name}</h3>
              <p className="text-gray-600 text-lg">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Members;