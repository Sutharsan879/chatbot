import { useQuery } from '@apollo/client';
import { GET_CHATS } from '../graphql/queries';

export function ChatList({ onSelectChat, selectedChatId }) {
  const { loading, error, data } = useQuery(GET_CHATS);

  if (loading) return <p>Loading chats...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="chat-list">
      <h2>Your Chats</h2>
      <button onClick={() => onSelectChat('new')}>+ New Chat</button>
      
      <ul>
        {data.chats.map(chat => (
          <li 
            key={chat.id} 
            className={selectedChatId === chat.id ? 'selected' : ''}
            onClick={() => onSelectChat(chat.id)}
          >
            {chat.title || `Chat ${chat.id.slice(-4)}`}
          </li>
        ))}
      </ul>
    </div>
  );
}