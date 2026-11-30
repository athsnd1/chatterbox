import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast, { Toaster } from "react-hot-toast";
import ErrorComponent from "./components/Error";
import Loading from "./components/Loading";
import MessageBoard from "./components/MessageBoard";
import MessageInput from "./components/MessageInput";
import NameInput from "./components/NameInput";
import Footer from "./components/Footer";
import { getMessages } from "./services/getMessages";
import type { Message } from "./types/message.type";

const NAME_STORAGE_KEY = "chatterbox-name";

export default function App() {
  const queryClient = useQueryClient();
  const socketRef = useRef<WebSocket | null>(null);
  const [nameDraft, setNameDraft] = useState(() =>
    localStorage.getItem(NAME_STORAGE_KEY) ?? "",
  );
  const [savedName, setSavedName] = useState(() =>
    localStorage.getItem(NAME_STORAGE_KEY)?.trim() || "anonymous",
  );
  const [messageDraft, setMessageDraft] = useState("");

  const { data, isPending, isError, error } = useQuery<Message[]>({
    queryKey: ["messages"],
    queryFn: getMessages,
  });

  useEffect(() => {
    const socket = new WebSocket(import.meta.env.VITE_WS_URL);
    socketRef.current = socket;

    socket.onmessage = (event) => {
      try {
        const incomingMessage = JSON.parse(event.data) as Message;
        queryClient.setQueryData<Message[]>(["messages"], (current) =>
          current ? [...current, incomingMessage] : [incomingMessage],
        );
      } catch {
        toast.error("Received an invalid message");
      }
    };

    socket.onerror = () => {
      toast.error("WebSocket connection failed");
    };

    return () => {
      socket.close();
      socketRef.current = null;
    };
  }, [queryClient]);

  const saveName = () => {
    const nextName = nameDraft.trim();

    if (!nextName) {
      localStorage.removeItem(NAME_STORAGE_KEY);
      setSavedName("anonymous");
      setNameDraft("");
      toast.success("You are now anonymous");
      return;
    }

    localStorage.setItem(NAME_STORAGE_KEY, nextName);
    setSavedName(nextName);
    toast.success(`Name saved as ${nextName}`);
  };

  const sendMessage = () => {
    const message = messageDraft.trim();

    if (!message) return;

    const socket = socketRef.current;
    if (!socket || socket.readyState !== WebSocket.OPEN) {
      toast.error("You are not connected to the chat");
      return;
    }

    socket.send(JSON.stringify({
      name: savedName,
      message,
    }));
    setMessageDraft("");
  };

  if (isPending) {
    return <Loading />;
  }

  if (isError) {
    return <ErrorComponent message={error.message} />;
  }

  return (
    <main className="h-dvh overflow-hidden bg-slate-950 px-4 py-4 text-slate-100 sm:py-6">
      <Toaster position="top-right" />
      <div className="mx-auto flex h-full w-full max-w-2xl flex-col">
        <div className="shrink-0">
          <NameInput
            name={nameDraft}
            onNameChange={setNameDraft}
            onSave={saveName}
          />
        </div>
        <MessageBoard messages={data ?? []} />
        <div className="shrink-0">
          <MessageInput
            message={messageDraft}
            onMessageChange={setMessageDraft}
            onSend={sendMessage}
          />
        </div>
        <Footer />
      </div>
    </main>
  );
}
