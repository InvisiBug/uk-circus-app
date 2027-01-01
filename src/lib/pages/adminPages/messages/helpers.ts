import type { Dispatch, FormEvent, SetStateAction } from "react";
import { adminMessagesApi } from "@/lib/api";
import type { AdminMessage } from "@/lib/types";

type Setter<T> = Dispatch<SetStateAction<T>>;

type SendMessageState = {
  eventId: string;
  eventName: string;
  message: string;
  setMessage: Setter<string>;
  setIsSending: Setter<boolean>;
  setError: Setter<string>;
  setNotice: Setter<string>;
  setMessages: Setter<AdminMessage[]>;
};

export async function sendMessage(submitEvent: FormEvent<HTMLFormElement>, state: SendMessageState) {
  const { eventId, eventName, message, setMessage, setIsSending, setError, setNotice, setMessages } = state;
  submitEvent.preventDefault();
  if (!eventId) return;

  setIsSending(true);
  setError("");
  setNotice("");

  try {
    const savedMessage = await adminMessagesApi.createMessage(eventId, message);

    setMessage("");

    setMessages((currentMessages) => [savedMessage, ...currentMessages]);

    setNotice(`Message pushed and saved`);
  } catch (sendError: unknown) {
    setError(sendError instanceof Error ? sendError.message : "Could not save the message.");
  } finally {
    setIsSending(false);
  }
}

type DeleteMessageState = {
  eventId: string;
  setDeletingMessageId: Setter<string | null>;
  setError: Setter<string>;
  setNotice: Setter<string>;
  setMessages: Setter<AdminMessage[]>;
  setPushNoticeVersions: Setter<Record<string, number>>;
};

export async function deleteMessage(sentMessage: AdminMessage, state: DeleteMessageState) {
  const { eventId, setDeletingMessageId, setError, setNotice, setMessages, setPushNoticeVersions } = state;
  if (!eventId || !window.confirm("Delete this sent message? This cannot be undone.")) return;

  setDeletingMessageId(sentMessage.id);
  setError("");
  setNotice("");

  try {
    await adminMessagesApi.deleteMessage(eventId, sentMessage.id);
    setMessages((currentMessages) => currentMessages.filter((item) => item.id !== sentMessage.id));
    setPushNoticeVersions((currentVersions) => {
      const nextVersions = { ...currentVersions };
      delete nextVersions[sentMessage.id];
      return nextVersions;
    });
    setNotice("Message deleted.");
  } catch (deleteError: unknown) {
    setError(deleteError instanceof Error ? deleteError.message : "Could not delete the message.");
  } finally {
    setDeletingMessageId(null);
  }
}
