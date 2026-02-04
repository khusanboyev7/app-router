import Link from "next/link";
import { notFound } from "next/navigation";

const ALLOWED = ["posts", "comments", "albums", "todos", "users"] as const;
type Resource = (typeof ALLOWED)[number];

export const revalidate = 300; // ✅ ISG details ham

function isResource(x: string): x is Resource {
  return (ALLOWED as readonly string[]).includes(x);
}

async function getItem(resource: Resource, id: string) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/${resource}/${id}`,
    { next: { revalidate: 300 } }, // ✅ ISG fetch
  );
  if (!res.ok) return null;
  return res.json();
}

// ✅ Build-time’da resurslar sahifasi tayyor bo‘ladi
export async function generateStaticParams() {
  // JSONPlaceholder’da juda ko‘p item bor (posts 100, comments 500...).
  // Shuning uchun faqat "top" qismini prebuild qilamiz (tezroq build).
  const top = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const params: { resource: Resource; id: string }[] = [];
  for (const r of ALLOWED) {
    for (const id of top) params.push({ resource: r, id: String(id) });
  }
  return params;
}

function extraLocal(resource: Resource, item: any) {
  // o'zimdan qo'shimcha demo data
  const score = (item?.id ?? 1) * 7;
  return {
    badge: `LocalScore: ${score}`,
    note: `This is local info for ${resource} #${item?.id}. Replace with your real logic later.`,
    tags:
      resource === "todos"
        ? ["task", item?.completed ? "done" : "pending"]
        : ["demo", "isg"],
  };
}

function renderPretty(resource: Resource, item: any) {
  switch (resource) {
    case "posts":
      return (
        <>
          <div className="row">
            <span className="k">Title</span> <span>{item.title}</span>
          </div>
          <div className="row">
            <span className="k">UserId</span> <span>{item.userId}</span>
          </div>
          <div className="hr" />
          <div className="muted">{item.body}</div>
        </>
      );

    case "comments":
      return (
        <>
          <div className="row">
            <span className="k">Name</span> <span>{item.name}</span>
          </div>
          <div className="row">
            <span className="k">Email</span> <span>{item.email}</span>
          </div>
          <div className="row">
            <span className="k">PostId</span> <span>{item.postId}</span>
          </div>
          <div className="hr" />
          <div className="muted">{item.body}</div>
        </>
      );

    case "albums":
      return (
        <>
          <div className="row">
            <span className="k">Title</span> <span>{item.title}</span>
          </div>
          <div className="row">
            <span className="k">UserId</span> <span>{item.userId}</span>
          </div>
        </>
      );

    case "todos":
      return (
        <>
          <div className="row">
            <span className="k">Title</span> <span>{item.title}</span>
          </div>
          <div className="row">
            <span className="k">UserId</span> <span>{item.userId}</span>
          </div>
          <div className="row">
            <span className="k">Done</span>{" "}
            <span>{String(item.completed)}</span>
          </div>
        </>
      );

    case "users":
      return (
        <>
          <div className="row">
            <span className="k">Name</span> <span>{item.name}</span>
          </div>
          <div className="row">
            <span className="k">Email</span> <span>{item.email}</span>
          </div>
          <div className="row">
            <span className="k">Phone</span> <span>{item.phone}</span>
          </div>
          <div className="row">
            <span className="k">Website</span> <span>{item.website}</span>
          </div>
          <div className="hr" />
          <div className="muted">
            {item?.address?.city}, {item?.address?.street},{" "}
            {item?.address?.suite}
          </div>
          <div className="hr" />
          <div>
            <b>{item?.company?.name}</b>
          </div>
          <div className="muted">“{item?.company?.catchPhrase}”</div>
        </>
      );
  }
}

export default async function ResourceDetails(props: {
  params: Promise<{ resource: string; id: string }>;
}) {
  const { resource, id } = await props.params; // ✅ Next 16: params promise

  if (!isResource(resource)) return notFound();

  const item = await getItem(resource, id);
  if (!item) return notFound();

  const extra = extraLocal(resource, item);

  return (
    <div>
      <Link className="back" href={`/${resource}`}>
        ← Back to {resource}
      </Link>

      <div className="detailsCard">
        <div className="cardTop">
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div className="avatar">{String(item.id).padStart(2, "0")}</div>
            <div>
              <h2 className="h2">
                {resource.toUpperCase()} • #{item.id}
              </h2>
              <div className="muted">{extra.badge}</div>
            </div>
          </div>
          <div className="pill">ISG</div>
        </div>

        <div className="hr" />

        {renderPretty(resource, item)}

        <div className="hr" />

        <div className="detailsCard" style={{ boxShadow: "none" }}>
          <h3 style={{ marginTop: 0 }}>Extra (local)</h3>
          <div className="muted">{extra.note}</div>
          <div style={{ marginTop: 10 }}>
            <b>Tags:</b> {extra.tags.join(", ")}
          </div>
        </div>
      </div>
    </div>
  );
}
