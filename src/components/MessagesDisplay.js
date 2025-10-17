// MessagesDisplay.js
import React, { useEffect, useRef } from 'react';
import { useChatWebSocket } from '../hooks/useChatWebSocket';
import { useChatHistory } from '../hooks/useChatHistory';
import { useChatStore } from '../stores/useChatStore';

/**
 * Component for displaying chat messages
 * @param {Object} props - Component props
 * @param {string} props.roomId - The ID of the chat room
 */
const MessagesDisplay = ({ roomId }) => {
  const messagesEndRef = useRef(null);
  const { connectionStatus, sendMessage } = useChatWebSocket(roomId);
  const { data: chatHistory, isLoading, error } = useChatHistory(roomId);
  
  // Get messages from Zustand store
  const { 
    messages, 
    rooms, 
    markMessagesAsRead 
  } = useChatStore();
  
  // Get message IDs for this room
  const messageIds = rooms[roomId]?.messages || [];
  
  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messageIds.length]);
  
  // Mark messages as read when component mounts or when new messages arrive
  useEffect(() => {
    if (roomId) {
      markMessagesAsRead(roomId);
    }
  }, [roomId, markMessagesAsRead, messageIds.length]);
  
  // Handle sending a new message
  const handleSendMessage = (text) => {
    if (!text.trim()) return;
    
    sendMessage({
      roomId,
      text,
      type: 'text',
      senderId: 'current-user-id', // This would come from auth context in a real app
    });
  };
  
  // Render connection status
  const renderConnectionStatus = () => {
    switch (connectionStatus) {
      case 'connected':
        return <div className="status-badge connected">Connected</div>;
      case 'connecting':
        return <div className="status-badge connecting">Connecting...</div>;
      case 'disconnected':
        return <div className="status-badge disconnected">Disconnected</div>;
      case 'error':
        return <div className="status-badge error">Connection Error</div>;
      default:
        return null;
    }
  };
  
  // Render loading state
  if (isLoading) {
    return <div className="loading">Loading chat history...</div>;
  }
  
  // Render error state
  if (error) {
    return <div className="error">Error loading chat: {error.message}</div>;
  }
  
  return (
    <div className="chat-container">
      {renderConnectionStatus()}
      
      <div className="messages-list">
        {messageIds.map(id => {
          const message = messages[id];
          if (!message) return null;
          
          return (
            <div 
              key={id} 
              className={`message ${message.senderId === 'current-user-id' ? 'sent' : 'received'}`}
            >
              <div className="message-content">{message.text}</div>
              <div className="message-meta">
                <span className="timestamp">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </span>
                <span className="status">{message.status}</span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="message-input">
        <form onSubmit={(e) => {
          e.preventDefault();
          const input = e.target.elements.messageText;
          handleSendMessage(input.value);
          input.value = '';
        }}>
          <input 
            type="text" 
            name="messageText" 
            placeholder="Type a message..." 
            disabled={connectionStatus !== 'connected'}
          />
          <button 
            type="submit" 
            disabled={connectionStatus !== 'connected'}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default MessagesDisplay;