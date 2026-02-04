import Link from "next/link";
import { notFound } from "next/navigation";

const ALLOWED = ["posts", "comments", "albums", "todos", "users"] as const;
type Resource = (typeof ALLOWED)[number];

export const revalidate = 300; // ✅ ISG: har 5 daqiqada yangilanadi

function isResource(x: string): x is Resource {
  return (ALLOWED as readonly string[]).includes(x);
}

async function getList(resource: Resource) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/${resource}`, {
    next: { revalidate: 300 }, // ✅ ISG fetch
  });
  if (!res.ok) throw new Error("Fetch error");
  return res.json();
}

// ✅ /posts, /comments, /albums, /todos, /users sahifalarini build-time’da tayyorlab qo‘yadi
export async function generateStaticParams() {
  return ALLOWED.map((r) => ({ resource: r }));
}

function pickTitle(resource: Resource, item: any): string {
  switch (resource) {
    case "users":
      return item?.name ?? `User #${item?.id}`;
    case "comments":
      return item?.name ?? `Comment #${item?.id}`;
    default:
      return item?.title ?? `${resource} #${item?.id}`;
  }
}

function pickMeta(resource: Resource, item: any): string {
  switch (resource) {
    case "posts":
      return `userId: ${item?.userId}`;
    case "comments":
      return item?.email ?? "—";
    case "albums":
      return `userId: ${item?.userId}`;
    case "todos":
      return item?.completed ? "completed: true" : "completed: false";
    case "users":
      return item?.email ?? "—";
  }
}

export default async function ResourceList({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;

  if (!isResource(resource)) return notFound();

  const items = await getList(resource);

  return (
    <div>
      <div className="hero">
        <div>
          <h1 className="h1">{resource.toUpperCase()}</h1>
          <p className="sub">
            ISG: bu list sahifa static chiqadi, va revalidate bo‘lib turadi.
          </p>
        </div>
        <div className="badge">Count: {items.length}</div>
      </div>

      <div className="grid">
        {items.map((it: any) => (
          <Link key={it.id} href={`/${resource}/${it.id}`} className="card">
            <div className="cardTop">
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <div className="avatar">{String(it.id).padStart(2, "0")}</div>
                <div>
                  <p className="name">{pickTitle(resource, it)}</p>
                  <p className="meta">{pickMeta(resource, it)}</p>
                </div>
              </div>
              <div className="pill">Details</div>
            </div>

            <div className="cardBody">
              <div className="row">
                <span className="k">ID</span> <span>{it.id}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
