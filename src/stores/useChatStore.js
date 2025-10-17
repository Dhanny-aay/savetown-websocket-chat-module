// useChatStore.js
import create from 'zustand';

/**
 * Zustand store for managing chat state
 */
const useChatStore = create((set, get) => ({
  // Normalized data structure
  messages: {},
  users: {},
  rooms: {},
  
  /**
   * Add a new message to the store
   * @param {Object} message - The message object to add
   */
  addMessage: (message) => set((state) => {
    const { messages, rooms } = state;
    const roomMessages = rooms[message.roomId]?.messages || [];
    
    return {
      messages: {
        ...messages,
        [message.id]: message
      },
      rooms: {
        ...rooms,
        [message.roomId]: {
          ...rooms[message.roomId],
          messages: [...roomMessages, message.id],
          lastActivity: new Date().toISOString()
        }
      }
    };
  }),
  
  /**
   * Update the status of a message
   * @param {string} messageId - The ID of the message to update
   * @param {string} status - The new status
   */
  updateMessageStatus: (messageId, status) => set((state) => {
    const message = state.messages[messageId];
    if (!message) return state;
    
    return {
      messages: {
        ...state.messages,
        [messageId]: {
          ...message,
          status
        }
      }
    };
  }),
  
  /**
   * Mark messages as read for a specific room
   * @param {string} roomId - The ID of the room
   */
  markMessagesAsRead: (roomId) => set((state) => {
    const { messages, rooms } = state;
    const roomMessageIds = rooms[roomId]?.messages || [];
    const updatedMessages = { ...messages };
    
    roomMessageIds.forEach(messageId => {
      if (updatedMessages[messageId] && updatedMessages[messageId].status !== 'read') {
        updatedMessages[messageId] = {
          ...updatedMessages[messageId],
          status: 'read'
        };
      }
    });
    
    return { messages: updatedMessages };
  }),
  
  /**
   * Update a user's status
   * @param {string} userId - The ID of the user
   * @param {string} status - The new status
   */
  updateUserStatus: (userId, status) => set((state) => {
    const user = state.users[userId];
    if (!user) return state;
    
    return {
      users: {
        ...state.users,
        [userId]: {
          ...user,
          status
        }
      }
    };
  }),
  
  /**
   * Clear all messages for a specific room
   * @param {string} roomId - The ID of the room
   */
  clearRoomMessages: (roomId) => set((state) => {
    const { rooms, messages } = state;
    const room = rooms[roomId];
    if (!room) return state;
    
    const messageIds = room.messages || [];
    const updatedMessages = { ...messages };
    
    // Remove messages from the messages object
    messageIds.forEach(id => {
      delete updatedMessages[id];
    });
    
    return {
      messages: updatedMessages,
      rooms: {
        ...rooms,
        [roomId]: {
          ...room,
          messages: []
        }
      }
    };
  })
}));

export { useChatStore };