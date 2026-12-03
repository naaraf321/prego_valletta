
import Image from "next/image";
import "./Chef.css";


const team = [
  {
    id: "chef",
    name: "Cormack Spiteri",
    role: "Chef",
    image: "/images/team/chef.jpg",
    position: "50% 35%",
  },
  {
    id: "manager",
    name: "Paurick Spiteri",
    role: "Manager",
    image: "/images/team/manager.jpg",
    position: "50% 35%",
  },
];

export default function Chef() {

  return (
    <section
      className="section chef-section prego-team"
      id="chef"
      aria-labelledby="prego-team-title"
    >
      <div className="prego-team__container">
        <header className="prego-team__header">
          <span className="prego-team__eyebrow reveal">
            <span className="prego-team__eyebrow-dot" />
            MEET OUR TEAM
          </span>

          <h2
            id="prego-team-title"
            className="prego-team__heading reveal"
          >
            THE FACES
            <br />
            <em>BEHIND PREGO.</em>
          </h2>

          <p className="prego-team__subtitle reveal">
            REAL PEOPLE. REAL PASSION.
          </p>
        </header>

        <div className="prego-team__grid">
          {team.map((member) => (
            <article
              className="prego-team__card reveal"
              key={member.id}
            >
              {/* */}

              <div className="prego-team__portrait">
                <Image
                  src={member.image}
                  alt={`Prego ${member.name}`}
                  fill
                  sizes="(max-width: 700px) 190px, (max-width: 1024px) 180px, 220px"
                  style={{
                    objectFit: "cover",
                    objectPosition: member.position,
                  }}
                />
              </div>

              <h3 className="prego-team__name">
                {member.name}
              </h3>

              <span className="prego-team__role">
                {member.role}
              </span>

              <div className="prego-team__bottom-line" />
            </article>
          ))}
        </div>

        
      </div>
    </section>
  );
}
