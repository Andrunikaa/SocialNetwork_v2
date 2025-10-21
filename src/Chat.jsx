import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { useParams } from "react-router-dom";

export default function Chat() {
  const { friend: friendId } = useParams();

  const [me, setMe] = useState({}); //текущий пользователь {user}
  const [friend, setFriend] = useState(); //собеседник
  const [messages, setMessage] = useState(); //список всех сообщений в диалоге
  const [text, setText] = useState(); //текущее набираемое сообщение

  useEffect(() => {
    async function loadMe() {
      const { data } = await supabase.auth.getSession();
      setMe(data.session.user);
    }
    loadMe();
  }, []);

  return <div>Чат пользователей</div>;
}
