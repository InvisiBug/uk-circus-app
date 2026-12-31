import { useEffect, useState, type FormEvent } from "react";
import { adminMessagesApi } from "@/lib/api";
import { FormButton, FormLabel, FormMessage, FormSection, FormTextarea } from "@/lib/components";
import { useAppContext } from "@/lib/context";
import type { AdminMessage } from "@/lib/types";

const AdminMessagesPage = () => {
  const { event } = useAppContext();
  const eventId = event._id ?? event.id ?? "";
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [messages, setMessages] = useState<AdminMessage[]>([]);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [messagesError, setMessagesError] = useState("");
  const [pushNoticeVersions, setPushNoticeVersions] = useState<Record<string, number>>({});

  useEffect(() => {
    let isCurrent = true;

    if (!eventId) {
      setMessages([]);
      setIsLoadingMessages(false);
      setMessagesError("");
      setPushNoticeVersions({});
      return () => { isCurrent = false; };
    }

    setIsLoadingMessages(true);
    setMessagesError("");
    setPushNoticeVersions({});

    void adminMessagesApi.getMessages(eventId)
      .then((results) => {
        if (isCurrent) setMessages(results);
      })
      .catch((loadError: unknown) => {
        if (isCurrent) setMessagesError(loadError instanceof Error ? loadError.message : "Could not load messages.");
      })
      .finally(() => {
        if (isCurrent) setIsLoadingMessages(false);
      });

    return () => { isCurrent = false; };
  }, [eventId]);

  const sendMessage = async (submitEvent: FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    if (!eventId) return;

    setIsSending(true);
    setError("");
    setNotice("");

    try {
      const savedMessage = await adminMessagesApi.createMessage(eventId, message);
      setMessage("");
      setMessages((currentMessages) => [savedMessage, ...currentMessages]);
      setNotice(`Message saved for ${event.name}. Message ID: ${savedMessage.id}`);
    } catch (sendError: unknown) {
      setError(sendError instanceof Error ? sendError.message : "Could not save the message.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="admin-messages-title">
      <header className="mb-8">
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">Admin messaging</p>
        <h1 id="admin-messages-title" className="mt-2 text-4xl font-black tracking-tight text-[#14213d] dark:text-[#f5f5f5]">Messages</h1>
        <p className="mt-3 leading-7 text-[#4f5d75] dark:text-[#bdbdbd]">Save a message for the currently selected event. Push delivery can be connected later.</p>
      </header>

      <FormSection>
        <p className="mb-5 text-sm text-[#64748b] dark:text-[#a3a3a3]">
          Current event: <strong className="text-[#14213d] dark:text-[#f5f5f5]">{event.name || "No event selected"}</strong>
        </p>

        <form onSubmit={sendMessage} className="space-y-5">
          <FormLabel htmlFor="admin-message">Message</FormLabel>
          <FormTextarea
            id="admin-message"
            name="message"
            rows={6}
            maxLength={5000}
            required
            value={message}
            onChange={(changeEvent) => setMessage(changeEvent.target.value)}
            placeholder="Write an update for this event…"
          />

          {error && <FormMessage kind="error">{error}</FormMessage>}
          {notice && <FormMessage kind="notice">{notice}</FormMessage>}

          <FormButton type="submit" variant="primary" disabled={!eventId || isSending}>
            {isSending ? "Saving…" : "Send"}
          </FormButton>
        </form>
      </FormSection>

      <section className="mt-8" aria-labelledby="sent-messages-title">
        <h2 id="sent-messages-title" className="mb-4 text-2xl font-black text-[#14213d] dark:text-[#f5f5f5]">Sent messages</h2>
        {isLoadingMessages ? (
          <p className="text-sm text-[#64748b] dark:text-[#a3a3a3]">Loading messages…</p>
        ) : messagesError ? (
          <FormMessage kind="error">{messagesError}</FormMessage>
        ) : messages.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[#d8deeb] p-6 text-sm text-[#64748b] dark:border-[#353535] dark:text-[#a3a3a3]">No messages have been sent to this event yet.</p>
        ) : (
          <ul className="space-y-4">
            {messages.map((sentMessage) => {
              const pushNoticeVersion = pushNoticeVersions[sentMessage.id];

              return (
                <li key={sentMessage.id} className="rounded-2xl border border-[#d8deeb] bg-white/85 p-5 dark:border-[#353535] dark:bg-[#1a1a1a]/85">
                  <p className="whitespace-pre-wrap wrap-break-word text-[#14213d] dark:text-[#f5f5f5]">{sentMessage.message}</p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <time className="text-xs text-[#64748b] dark:text-[#a3a3a3]" dateTime={sentMessage.createdAt}>
                      {new Date(sentMessage.createdAt).toLocaleString()}
                    </time>
                    <FormButton
                      type="button"
                      variant="secondary"
                      onClick={() => setPushNoticeVersions((currentVersions) => ({
                        ...currentVersions,
                        [sentMessage.id]: (currentVersions[sentMessage.id] ?? 0) + 1,
                      }))}
                    >
                      Push
                    </FormButton>
                  </div>
                  {pushNoticeVersion !== undefined && (
                    <FormMessage key={pushNoticeVersion} kind="notice" className="mt-4">
                      Message has been pushed.
                    </FormMessage>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </section>
  );
};

export default AdminMessagesPage;
