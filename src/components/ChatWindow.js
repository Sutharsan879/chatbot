import { useState } from 'react';
import { useQuery, useMutation, useSubscription } from '@apollo/client';
import { GET_MESSAGES, SEND_MESSAGE } from '../graphql/queries';
import { MESSAGE_SUBSCRIPTION } from '../graphql/subscriptions';

export function ChatWindow({ chatId, isNewChat }) {
  const [message, setMessage] = useState('');
  
  const { loading, error, data } = useQuery(GET_MESSAGES, {
    variables: { chatId },
    skip: isNewChat
  });

  useSubscription(MESSAGE_SUBSCRIPTION, {
    variables: { chatId },
    skip: isNewChat,
    onData: ({ data }) => {
      // Handle new messages via subscription
      console.log('New message:', data);
    }
  });

  const [sendMessage] = useMutation(SEND_MESSAGE);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    try {
      await sendMessage({
        variables: {
          chatId: isNewChat ? null : chatId,
          content: message
        }
      });
      setMessage('');
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  if (isNewChat) {
    return (
      <div className="chat-window">
        <div className="messages">
          <p>Start a new conversation</p>
        </div>
        <form onSubmit={handleSendMessage} className="message-form">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
          />
          <button type="submit">Send</button>
        </form>
      </div>
    );
  }

  if (loading) return <p>Loading messages...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="chat-window">
      <div className="messages">
        {data.messages.map(msg => (
          <div key={msg.id} className={`message ${msg.is_bot ? 'bot' : 'user'}`}>
            <p>{msg.content}</p>
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage} className="message-form">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}