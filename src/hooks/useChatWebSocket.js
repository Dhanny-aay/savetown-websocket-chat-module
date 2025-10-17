// useChatWebSocket.js
import { useState, useEffect, useRef, useCallback } from 'react';
import { useChatStore } from '../stores/useChatStore';

export const useChatWebSocket = (roomId) => {
  const [connectionStatus, setConnectionStatus] = useState('disconnected');
  const socketRef = useRef(null);
  const { addMessage, updateMessageStatus } = useChatStore();
  
  useEffect(() => {
    // Connection setup
    const connectWebSocket = () => {
      setConnectionStatus('connecting');
      const socket = new WebSocket(`wss://api.savetown.com/chat/${roomId}`);
      
      socket.onopen = () => {
        setConnectionStatus('connected');
        console.log('WebSocket connection established');
      };
      
      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        
        // Handle different message types
        switch (data.type) {
          case 'NEW_MESSAGE':
            addMessage(data.payload);
            break;
          case 'MESSAGE_STATUS_UPDATE':
            updateMessageStatus(data.payload.messageId, data.payload.status);
            break;
          // Other cases...
        }
      };
      
      socket.onerror = (error) => {
        console.error('WebSocket error:', error);
        setConnectionStatus('error');
      };
      
      socket.onclose = () => {
        setConnectionStatus('disconnected');
        // Attempt reconnection after delay
        setTimeout(() => {
          if (socketRef.current?.readyState !== WebSocket.OPEN) {
            connectWebSocket();
          }
        }, 3000);
      };
      
      socketRef.current = socket;
    };
    
    connectWebSocket();
    
    // Cleanup on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [roomId, addMessage, updateMessageStatus]);
  
  // Send message function
  const sendMessage = useCallback((message) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      // Add optimistic message to local state first
      addMessage({
        ...message,
        status: 'sending',
        timestamp: new Date().toISOString(),
      });
      
      // Then send to server
      socketRef.current.send(JSON.stringify({
        type: 'SEND_MESSAGE',
        payload: message
      }));
    } else {
      console.error('WebSocket not connected');
      // Handle offline message queueing
    }
  }, [addMessage]);
  
  return { connectionStatus, sendMessage };
};