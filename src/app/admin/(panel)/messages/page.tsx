import { db } from "@/lib/db";
import { deleteMessage, toggleRead } from "../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function MessagesAdmin() {
  const messages = await db.message.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="max-w-4xl">
      <h1 className="display text-5xl">Messages</h1>
      <p className="mt-2 text-sm text-muted">Sent through the contact form on the homepage.</p>

      {messages.length === 0 ? (
        <p className="mt-10 text-muted">No messages yet.</p>
      ) : (
        <ul className="mt-10 space-y-4">
          {messages.map((m) => (
            <li key={m.id} className={"rounded-lg border p-5 " + (m.read ? "border-line" : "border-accent")}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">
                  {m.name}
                  {m.company && <span className="font-normal text-muted"> · {m.company}</span>}
                </p>
                <time className="text-xs text-muted">{m.createdAt.toLocaleString("en-GB")}</time>
              </div>
              <a href={`mailto:${m.email}`} className="text-sm text-accent">
                {m.email}
              </a>
              <p className="mt-4 whitespace-pre-wrap text-[15px]">{m.body}</p>
              <div className="mt-4 flex gap-3">
                <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your message")}`} className="rounded-md bg-ink px-3 py-1.5 text-sm text-bg">
                  Reply by e-mail
                </a>
                <form action={toggleRead}>
                  <input type="hidden" name="id" value={m.id} />
                  <button className="rounded-md border border-line px-3 py-1.5 text-sm hover:border-accent">{m.read ? "Mark as unread" : "Mark as read"}</button>
                </form>
                <form action={deleteMessage}>
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmButton message="Delete this message? This cannot be undone.">Delete</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
