import Link from "next/link";

const RESOURCES = [
  { key: "posts", label: "Posts" },
  { key: "comments", label: "Comments" },
  { key: "albums", label: "Albums" },
  { key: "todos", label: "Todos" },
  { key: "users", label: "Users" },
] as const;

export const revalidate = 300;

export default function Home() {
  return (
    <div>
      <div className="hero">
        <div>
          <h1 className="h1">JSONPlaceholder Explorer</h1>
          <p className="sub">
            ISG (revalidate) bilan: list + details. (photos kiritilmagan)
          </p>
        </div>
        <div className="badge">App Router • ISG</div>
      </div>

      <div className="grid">
        {RESOURCES.map((r) => (
          <Link key={r.key} href={`/${r.key}`} className="card">
            <div className="cardTop">
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div className="avatar">{r.label.slice(0, 1)}</div>
                <div>
                  <p className="name">{r.label}</p>
                  <p className="meta">Open list → details</p>
                </div>
              </div>
              <div className="pill">ISG</div>
            </div>

            <div className="cardBody">
              <div className="row">
                <span className="k">Route</span>
                <span>/{r.key}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
