import Link from "next/link";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: { city: string; street: string; suite: string };
  company: { name: string; catchPhrase: string };
};

async function getUser(id: string): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    // jsonplaceholder’da id 1..10 bo’ladi, boshqa bo’lsa 404 qaytaradi
    throw new Error("User not found");
  }

  return res.json();
}

// o'zimdan qo'shimcha info (demo)
function extraProfile(id: number) {
  const role = id % 3 === 0 ? "Admin" : id % 3 === 1 ? "Manager" : "Member";
  const level = id % 2 === 0 ? "Pro" : "Starter";
  const skills =
    id % 2 === 0
      ? ["React", "Node.js", "PostgreSQL"]
      : ["TypeScript", "UI/UX", "REST API"];

  return {
    role,
    level,
    note: `This is a local demo note for user #${id}. You can replace it with your real data later.`,
    skills,
  };
}

export default async function UserDetails(props: {
  params: Promise<{ id: string }>;
}) {
  // ✅ Next 16: params promise -> await qilish shart
  const { id } = await props.params;

  const user = await getUser(id);
  const extra = extraProfile(user.id);

  return (
    <div>
      <Link className="back" href="/">
        ← Back
      </Link>

      <div className="detailsCard">
        <div className="cardTop">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div className="avatar">{user.name.slice(0, 1).toUpperCase()}</div>
            <div>
              <h2 className="h2">{user.name}</h2>
              <div className="muted">
                @{user.username} • {user.email}
              </div>
            </div>
          </div>
          <div className="pill">
            {extra.role} • {extra.level}
          </div>
        </div>

        <div className="hr" />

        <div className="grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
          <div className="detailsCard" style={{ boxShadow: "none" }}>
            <h3 style={{ marginTop: 0 }}>Contact</h3>
            <div className="row">
              <span className="k">Phone</span> <span>{user.phone}</span>
            </div>
            <div className="row">
              <span className="k">Website</span> <span>{user.website}</span>
            </div>
          </div>

          <div className="detailsCard" style={{ boxShadow: "none" }}>
            <h3 style={{ marginTop: 0 }}>Address</h3>
            <div className="row">
              <span className="k">City</span> <span>{user.address.city}</span>
            </div>
            <div className="row">
              <span className="k">Street</span>{" "}
              <span>{user.address.street}</span>
            </div>
            <div className="row">
              <span className="k">Suite</span> <span>{user.address.suite}</span>
            </div>
          </div>
        </div>

        <div className="hr" />

        <div className="detailsCard" style={{ boxShadow: "none" }}>
          <h3 style={{ marginTop: 0 }}>Company</h3>
          <div>
            <b>{user.company.name}</b>
          </div>
          <div className="muted">“{user.company.catchPhrase}”</div>
        </div>

        <div className="hr" />

        <div className="detailsCard" style={{ boxShadow: "none" }}>
          <h3 style={{ marginTop: 0 }}>Extra (local)</h3>
          <div className="muted">{extra.note}</div>
          <div style={{ marginTop: 10 }}>
            <b>Skills:</b> {extra.skills.join(", ")}
          </div>
        </div>
      </div>
    </div>
  );
}
