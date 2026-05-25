import React, { useState, useEffect } from "react";
import { Modal, TouchableOpacity, View, Text } from "react-native";
import { GiftedChat, Bubble, Send } from "react-native-gifted-chat";
import { MessageSquare, X, Sparkles } from "lucide-react-native";
import { useAuthStore } from "../store/auth-store";
import api from "../lib/api";

export default function ChatBot() {
  const [visible, setVisible] = useState(false);
  const [messages, setMessages] = useState([]);
  const { user } = useAuthStore();

  const fetchHistory = async () => {
    const res = await api.get("/chat/history");
    const formatted = res.data
      .map((m: any) => ({
        _id: m.id,
        text: m.content,
        createdAt: new Date(m.createdAt),
        user: {
          _id: m.role === "USER" ? 1 : 2,
          name: m.role === "USER" ? "Me" : "MediCare AI",
        },
      }))
      .reverse();
    setMessages(formatted);
  };

  useEffect(() => {
    if (visible) fetchHistory();
  }, [visible]);

  const onSend = async (newMsgs = []) => {
    setMessages((prev) => GiftedChat.append(prev, newMsgs));
    const res = await api.post("/chat/send", { message: newMsgs[0].text });

    const botMsg = {
      _id: Math.random(),
      text: res.data.content,
      createdAt: new Date(),
      user: { _id: 2, name: "MediCare AI" },
    };
    setMessages((prev) => GiftedChat.append(prev, [botMsg]));
  };

  return (
    <>
      <TouchableOpacity
        onPress={() => setVisible(true)}
        className="absolute bottom-8 right-8 h-16 w-16 items-center justify-center rounded-full bg-indigo-400 shadow-xl"
      >
        <MessageSquare color="white" size={28} />
      </TouchableOpacity>

      <Modal
        visible={visible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View className="flex-1 bg-[#F8FAFF]">
          {/* Header */}
          <View className="flex-row items-center justify-between border-b border-indigo-50 p-6 bg-white">
            <View className="flex-row items-center gap-3">
              <View className="rounded-2xl bg-indigo-50 p-2">
                <Sparkles size={20} color="#4F46E5" />
              </View>
              <Text className="text-lg font-black tracking-widest text-slate-900">
                MEDICARE AI
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setVisible(false)}
              className="rounded-full bg-slate-100 p-2"
            >
              <X size={20} color="#64748b" />
            </TouchableOpacity>
          </View>

          <GiftedChat
            messages={messages}
            onSend={onSend}
            user={{ _id: 1 }}
            renderBubble={(props) => (
              <Bubble
                {...props}
                wrapperStyle={{
                  right: {
                    backgroundColor: "#4F46E5",
                    borderRadius: 24,
                    padding: 4,
                  },
                  left: {
                    backgroundColor: "white",
                    borderRadius: 24,
                    padding: 4,
                    borderWidth: 1,
                    borderColor: "#EEF2FF",
                  },
                }}
                textStyle={{
                  right: { color: "white", fontWeight: "600" },
                  left: { color: "#1E293B", fontWeight: "600" },
                }}
              />
            )}
            renderSend={(props) => (
              <Send {...props}>
                <View className="mr-3 mb-2 h-10 w-10 items-center justify-center rounded-full bg-indigo-400">
                  <MessageSquare color="white" size={18} />
                </View>
              </Send>
            )}
          />
        </View>
      </Modal>
    </>
  );
}
