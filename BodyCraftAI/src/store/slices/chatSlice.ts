import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ChatMessage } from '../../types';
import { AIService } from '../../services/AIService';

interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
  error: string | null;
  contextData: {
    userProfile?: any;
    recentWorkouts?: any[];
    nutritionData?: any;
    progressData?: any[];
  };
}

const initialState: ChatState = {
  messages: [],
  isTyping: false,
  error: null,
  contextData: {},
};

// Async thunks
export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ userId, message, category }: {
    userId: string;
    message: string;
    category: 'nutrition' | 'workout' | 'general' | 'motivation';
  }, { getState }) => {
    const state = getState() as any;
    const context = {
      userProfile: state.user.user,
      recentWorkouts: state.workouts.workoutHistory.slice(0, 5),
      nutritionData: state.nutrition.currentDayNutrition,
      progressData: state.progress.progressData.slice(0, 10),
    };
    
    return await AIService.processMessage({
      userId,
      message,
      category,
      context,
    });
  }
);

export const fetchChatHistory = createAsyncThunk(
  'chat/fetchHistory',
  async ({ userId, limit }: { userId: string; limit?: number }) => {
    return await AIService.getChatHistory(userId, limit);
  }
);

export const clearChatHistory = createAsyncThunk(
  'chat/clearHistory',
  async (userId: string) => {
    await AIService.clearChatHistory(userId);
    return userId;
  }
);

export const generateMotivationalMessage = createAsyncThunk(
  'chat/generateMotivation',
  async ({ userId, context }: {
    userId: string;
    context: 'workout_completion' | 'goal_achievement' | 'streak' | 'encouragement';
  }) => {
    return await AIService.generateMotivationalMessage(userId, context);
  }
);

export const askNutritionQuestion = createAsyncThunk(
  'chat/askNutrition',
  async ({ userId, question, foodData }: {
    userId: string;
    question: string;
    foodData?: any;
  }) => {
    return await AIService.answerNutritionQuestion({
      userId,
      question,
      foodData,
    });
  }
);

export const getWorkoutSuggestions = createAsyncThunk(
  'chat/getWorkoutSuggestions',
  async ({ userId, preferences }: {
    userId: string;
    preferences: {
      duration?: number;
      intensity?: string;
      targetAreas?: string[];
    };
  }) => {
    return await AIService.getWorkoutSuggestions(userId, preferences);
  }
);

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    addUserMessage: (state, action: PayloadAction<{
      message: string;
      category: 'nutrition' | 'workout' | 'general' | 'motivation';
    }>) => {
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        userId: '', // Will be set by the component
        message: action.payload.message,
        response: '',
        timestamp: new Date(),
        category: action.payload.category,
      };
      state.messages.push(userMessage);
    },
    updateContextData: (state, action: PayloadAction<Partial<ChatState['contextData']>>) => {
      state.contextData = { ...state.contextData, ...action.payload };
    },
    setTyping: (state, action: PayloadAction<boolean>) => {
      state.isTyping = action.payload;
    },
    removeMessage: (state, action: PayloadAction<string>) => {
      state.messages = state.messages.filter(msg => msg.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      // Send message
      .addCase(sendMessage.pending, (state) => {
        state.isTyping = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isTyping = false;
        state.messages.push(action.payload);
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isTyping = false;
        state.error = action.error.message || 'Failed to send message';
      })
      // Fetch chat history
      .addCase(fetchChatHistory.fulfilled, (state, action) => {
        state.messages = action.payload.sort(
          (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        );
      })
      // Clear chat history
      .addCase(clearChatHistory.fulfilled, (state) => {
        state.messages = [];
      })
      // Generate motivational message
      .addCase(generateMotivationalMessage.fulfilled, (state, action) => {
        state.messages.push(action.payload);
      })
      // Ask nutrition question
      .addCase(askNutritionQuestion.pending, (state) => {
        state.isTyping = true;
      })
      .addCase(askNutritionQuestion.fulfilled, (state, action) => {
        state.isTyping = false;
        state.messages.push(action.payload);
      })
      .addCase(askNutritionQuestion.rejected, (state, action) => {
        state.isTyping = false;
        state.error = action.error.message || 'Failed to get nutrition answer';
      })
      // Get workout suggestions
      .addCase(getWorkoutSuggestions.pending, (state) => {
        state.isTyping = true;
      })
      .addCase(getWorkoutSuggestions.fulfilled, (state, action) => {
        state.isTyping = false;
        state.messages.push(action.payload);
      })
      .addCase(getWorkoutSuggestions.rejected, (state, action) => {
        state.isTyping = false;
        state.error = action.error.message || 'Failed to get workout suggestions';
      });
  },
});

export const {
  clearError,
  addUserMessage,
  updateContextData,
  setTyping,
  removeMessage,
} = chatSlice.actions;

export default chatSlice.reducer;