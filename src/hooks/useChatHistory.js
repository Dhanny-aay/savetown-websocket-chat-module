// useChatHistory.js
import { useQuery } from 'react-query';
import { fetchChatHistory } from '../api/chatApi';

/**
 * Hook for fetching and managing chat history with React Query
 * @param {string} roomId - The ID of the chat room
 * @param {Object} options - Additional options for the query
 * @returns {Object} Query result object with data, loading state, and error
 */
export const useChatHistory = (roomId, options = {}) => {
  const {
    limit = 50,
    offset = 0,
    enabled = true,
  } = options;

  return useQuery(
    ['chatHistory', roomId, { limit, offset }],
    () => fetchChatHistory(roomId, { limit, offset }),
    {
      enabled,
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      onSuccess: (data) => {
        // You could integrate with the chat store here if needed
        // For example, to add historical messages to the store
      },
    }
  );
};