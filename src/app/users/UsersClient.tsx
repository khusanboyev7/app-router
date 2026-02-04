"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string };
};

function statusById(id: number) {
  return id % 2 === 0 ? "Active" : "Pending";
}

export default function UsersClient() {
  const [users, setUsers] = useState<User[]>([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data: User[] = await res.json();
        setUsers(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return users;
    return users.filter((u) => {
      return (
        u.name.toLowerCase().includes(s) ||
        u.email.toLowerCase().includes(s) ||
        u.username.toLowerCase().includes(s)
      );
    });
  }, [users, q]);

  return (
    <div>
      <div className="hero">
        <div>
          <h1 className="h1">Users</h1>
          <p className="sub">
            Fetch orqali keladi. Card ustiga bossang — User Details sahifasiga
            o‘tadi.
          </p>
        </div>
        <div className="badge">Total: {filtered.length}</div>
      </div>

      <div className="searchRow">
        <input
          className="input"
          placeholder="Search by name / email / username..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="detailsCard">Loading users...</div>
      ) : (
        <div className="grid">
          {filtered.map((u) => (
            <Link key={u.id} href={`/users/${u.id}`} className="card">
              <div className="cardTop">
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div className="avatar">
                    {u.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <p className="name">{u.name}</p>
                    <p className="meta">
                      @{u.username} • {u.address.city}
                    </p>
                  </div>
                </div>
                <div className="pill">{statusById(u.id)}</div>
              </div>

              <div className="cardBody">
                <div className="row">
                  <span className="k">Email</span> <span>{u.email}</span>
                </div>
                <div className="row">
                  <span className="k">Phone</span> <span>{u.phone}</span>
                </div>
                <div className="row">
                  <span className="k">Company</span>{" "}
                  <span>{u.company.name}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
