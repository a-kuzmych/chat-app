import { useSocketContext } from "../context/SocketContext";
import { useEffect } from "react";
import useConversation from "../zustand/useConversation";

const useListenMessages = () => {
  const { socket } = useSocketContext();
  const {messages, setMessages} = useConversation();

  useEffect(() => {
    if (socket) {
      socket.on("newMessage", (message) => {
        message.shouldShake = true;
        // sound notification
        setMessages((prevMessages) => [...prevMessages, message]);
      });
    }

    return () => socket?.off("newMessage");
  }, [socket, setMessages, messages]);

  return { messages };
};

export default useListenMessages