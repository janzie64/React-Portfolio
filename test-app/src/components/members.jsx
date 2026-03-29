function Members() {
  const members = [
    { name: "Alberto Lauron", role: "Frontend Developer", image: "src/assets/imgs/member1.JPG" },
    { name: "Stephen Kelvin Abapo", role: "Backend Developer", image: "src/assets/imgs/member2.jpg" },
    { name: "Janz Axxl Sese", role: "Designer", image: "src/assets/imgs/member3.jpg" },
  ];

  return (
    <section id="members" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-10">Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <div key={index} className="bg-gray-100 rounded-lg shadow-lg p-6 hover:scale-105 transition-transform">
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
              />
              <h3 className="text-2xl font-semibold mb-1">{member.name}</h3>
              <p className="text-gray-600">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Members;