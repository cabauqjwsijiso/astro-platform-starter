import { ChatMessage } from '../types';

interface MessageContext {
  userProfile?: any;
  recentWorkouts?: any[];
  nutritionData?: any;
  progressData?: any[];
}

interface ProcessMessageParams {
  userId: string;
  message: string;
  category: 'nutrition' | 'workout' | 'general' | 'motivation';
  context: MessageContext;
}

export class AIService {
  private static apiKey = process.env.OPENAI_API_KEY || 'your-api-key-here';
  private static baseUrl = 'https://api.openai.com/v1';

  static async processMessage(params: ProcessMessageParams): Promise<ChatMessage> {
    const { userId, message, category, context } = params;

    try {
      // Create system prompt based on category and context
      const systemPrompt = this.createSystemPrompt(category, context);
      
      // In a real implementation, this would call OpenAI API or similar
      // For now, we'll simulate AI responses
      const response = await this.simulateAIResponse(message, category, context);

      const chatMessage: ChatMessage = {
        id: `msg_${Date.now()}`,
        userId,
        message,
        response,
        timestamp: new Date(),
        category,
      };

      return chatMessage;
    } catch (error) {
      console.error('AI Service error:', error);
      throw new Error('Failed to process message');
    }
  }

  private static createSystemPrompt(category: string, context: MessageContext): string {
    let basePrompt = `You are BodyCraft AI, a personal fitness and nutrition assistant. You provide helpful, accurate, and personalized advice based on the user's data.`;

    switch (category) {
      case 'nutrition':
        basePrompt += `\n\nYou specialize in nutrition advice, meal planning, and dietary guidance. Consider the user's caloric goals, macronutrient needs, and dietary preferences.`;
        break;
      case 'workout':
        basePrompt += `\n\nYou specialize in bodyweight fitness, exercise form, and workout programming. Focus on progressive overload and injury prevention.`;
        break;
      case 'motivation':
        basePrompt += `\n\nYou provide motivational support, helping users stay consistent with their fitness journey. Be encouraging and positive.`;
        break;
      default:
        basePrompt += `\n\nYou provide general fitness and wellness advice, covering all aspects of health and fitness.`;
    }

    // Add context information
    if (context.userProfile) {
      basePrompt += `\n\nUser Profile: ${JSON.stringify(context.userProfile)}`;
    }

    if (context.nutritionData) {
      basePrompt += `\n\nToday's Nutrition: ${JSON.stringify(context.nutritionData)}`;
    }

    if (context.recentWorkouts && context.recentWorkouts.length > 0) {
      basePrompt += `\n\nRecent Workouts: ${JSON.stringify(context.recentWorkouts)}`;
    }

    return basePrompt;
  }

  private static async simulateAIResponse(
    message: string,
    category: string,
    context: MessageContext
  ): Promise<string> {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const lowerMessage = message.toLowerCase();

    // Nutrition responses
    if (category === 'nutrition' || lowerMessage.includes('food') || lowerMessage.includes('eat') || lowerMessage.includes('calorie')) {
      if (lowerMessage.includes('protein')) {
        return `Based on your body composition, I recommend aiming for 1.6-2.2g of protein per kg of body weight. Great sources include lean meats, fish, eggs, Greek yogurt, and legumes. For post-workout, try to consume 20-30g of protein within 30 minutes to optimize muscle protein synthesis.`;
      }
      
      if (lowerMessage.includes('lose weight') || lowerMessage.includes('fat loss')) {
        return `For sustainable fat loss, create a moderate caloric deficit of 300-500 calories below your maintenance. Focus on whole foods, increase protein intake to preserve muscle mass, and include plenty of vegetables for satiety and nutrients. Aim to lose 0.5-1kg per week for best results.`;
      }
      
      if (lowerMessage.includes('meal prep') || lowerMessage.includes('planning')) {
        return `Meal prep is a game-changer! Start by planning 3-4 meals for the week. Cook proteins in batches (chicken, fish, tofu), prepare grains like quinoa or brown rice, and chop vegetables. Store in portion-controlled containers. This saves time and helps you stick to your nutrition goals.`;
      }

      return `I'd be happy to help with your nutrition! Based on your current goals and body composition, I can provide personalized advice on meal timing, macronutrient distribution, and food choices. What specific aspect of nutrition would you like to focus on?`;
    }

    // Workout responses
    if (category === 'workout' || lowerMessage.includes('exercise') || lowerMessage.includes('workout') || lowerMessage.includes('training')) {
      if (lowerMessage.includes('push up') || lowerMessage.includes('pushup')) {
        return `Push-ups are excellent for building upper body strength! Start with proper form: hands slightly wider than shoulders, body in a straight line, lower until chest nearly touches ground. If standard push-ups are challenging, try incline push-ups on a bench or wall push-ups first.`;
      }
      
      if (lowerMessage.includes('squat')) {
        return `Squats are the king of lower body exercises! Key points: feet shoulder-width apart, chest up, sit back like you're sitting in a chair, knees track over toes. Start with bodyweight squats, focusing on depth and control. Aim for 3 sets of 10-15 reps to begin.`;
      }
      
      if (lowerMessage.includes('beginner') || lowerMessage.includes('start')) {
        return `Welcome to your fitness journey! As a beginner, focus on learning proper form first. Start with 3 workouts per week, alternating between upper and lower body exercises. Begin with bodyweight movements like squats, push-ups, planks, and lunges. Progress gradually by adding reps before increasing difficulty.`;
      }
      
      if (lowerMessage.includes('sore') || lowerMessage.includes('pain')) {
        return `Some muscle soreness is normal after workouts (DOMS), but sharp pain isn't. For soreness, try light movement, stretching, and adequate rest. If you experience joint pain or sharp sensations, stop the exercise and consider consulting a healthcare professional. Recovery is just as important as training!`;
      }

      return `Great question about training! Based on your fitness level and body scan results, I can help you optimize your workouts. Whether you're looking to build strength, improve endurance, or work on specific muscle groups, I'm here to guide you. What's your main training focus right now?`;
    }

    // Motivation responses
    if (category === 'motivation' || lowerMessage.includes('motivation') || lowerMessage.includes('give up') || lowerMessage.includes('difficult')) {
      const motivationalResponses = [
        `Remember why you started! Every workout, every healthy meal choice is an investment in your future self. You're building not just a stronger body, but stronger discipline and mental resilience. Keep going! 💪`,
        
        `Progress isn't always linear, and that's perfectly normal! Some days will be harder than others, but consistency beats perfection every time. You've already taken the hardest step by starting. Trust the process and celebrate small wins along the way! 🌟`,
        
        `Your body is capable of amazing things, and you're proving that every day you show up. Even on days when motivation is low, remember that discipline will carry you through. You're stronger than you think, and I believe in you! 🔥`,
        
        `Every rep, every healthy choice, every moment you choose growth over comfort is shaping the person you're becoming. The journey isn't just about physical transformation—it's about becoming the best version of yourself. You've got this! ⚡`,
      ];
      
      return motivationalResponses[Math.floor(Math.random() * motivationalResponses.length)];
    }

    // General responses
    const generalResponses = [
      `I'm here to help you achieve your fitness and nutrition goals! Whether you need workout advice, nutrition guidance, or just some motivation, I've got your back. What would you like to focus on today?`,
      
      `Based on your progress so far, you're doing great! Consistency is key in any fitness journey. Is there anything specific about your current routine you'd like to optimize or any challenges you're facing?`,
      
      `Your health and fitness journey is unique to you. I'm here to provide personalized advice based on your body composition, goals, and preferences. How can I support you today?`,
    ];

    return generalResponses[Math.floor(Math.random() * generalResponses.length)];
  }

  static async getChatHistory(userId: string, limit: number = 50): Promise<ChatMessage[]> {
    // In a real app, fetch from Firebase
    // For now, return empty array
    return [];
  }

  static async clearChatHistory(userId: string): Promise<void> {
    // In a real app, clear from Firebase
    console.log('Clearing chat history for user:', userId);
  }

  static async generateMotivationalMessage(
    userId: string,
    context: 'workout_completion' | 'goal_achievement' | 'streak' | 'encouragement'
  ): Promise<ChatMessage> {
    const messages = {
      workout_completion: [
        "🎉 Amazing workout! You just invested in your future self. Every rep counts, and you nailed it today!",
        "💪 Workout complete! Your dedication is inspiring. Feel that sense of accomplishment - you earned it!",
        "🔥 Another workout in the books! You're building strength, endurance, and unstoppable momentum. Keep it up!",
      ],
      goal_achievement: [
        "🏆 Goal achieved! This is what happens when consistency meets determination. You should be proud!",
        "⭐ Congratulations on reaching your goal! This victory is proof of your commitment and hard work.",
        "🎯 Target hit! Your persistence has paid off. Time to set the next challenge and keep growing!",
      ],
      streak: [
        "🔥 Streak maintained! Your consistency is your superpower. Each day you show up, you get stronger!",
        "📈 Another day, another step forward! Your commitment to showing up daily is truly admirable.",
        "⚡ Consistency champion! Your daily dedication is building habits that will last a lifetime.",
      ],
      encouragement: [
        "💙 Remember, every expert was once a beginner. You're on the right path, trust the process!",
        "🌟 Your journey is unique and valuable. Celebrate the small wins - they add up to big transformations!",
        "🚀 You have everything within you to succeed. Believe in yourself as much as I believe in you!",
      ],
    };

    const contextMessages = messages[context];
    const message = contextMessages[Math.floor(Math.random() * contextMessages.length)];

    return {
      id: `motivation_${Date.now()}`,
      userId,
      message: 'Generate motivational message',
      response: message,
      timestamp: new Date(),
      category: 'motivation',
    };
  }

  static async answerNutritionQuestion(params: {
    userId: string;
    question: string;
    foodData?: any;
  }): Promise<ChatMessage> {
    const { userId, question, foodData } = params;

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    let response = '';
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes('how many calories')) {
      response = `Based on your body composition and goals, I recommend a daily caloric intake that supports your objectives. For fat loss, aim for a moderate deficit. For muscle gain, a slight surplus. Would you like me to calculate your specific needs?`;
    } else if (lowerQuestion.includes('what should i eat')) {
      response = `Focus on whole, nutrient-dense foods! Include lean proteins (chicken, fish, tofu), complex carbs (quinoa, sweet potatoes), healthy fats (avocado, nuts), and plenty of vegetables. Meal timing around workouts can also optimize your results.`;
    } else if (lowerQuestion.includes('supplement')) {
      response = `While whole foods should be your foundation, some supplements can be beneficial. Based on your goals, consider protein powder for convenience, creatine for strength training, and a good multivitamin for general health. Always consult with a healthcare provider first.`;
    } else {
      response = `That's a great nutrition question! Based on your current dietary intake and fitness goals, I can provide personalized advice. Your nutrition should support your training and help you feel energized throughout the day. What specific aspect would you like to explore further?`;
    }

    return {
      id: `nutrition_${Date.now()}`,
      userId,
      message: question,
      response,
      timestamp: new Date(),
      category: 'nutrition',
    };
  }

  static async getWorkoutSuggestions(
    userId: string,
    preferences: {
      duration?: number;
      intensity?: string;
      targetAreas?: string[];
    }
  ): Promise<ChatMessage> {
    const { duration = 30, intensity = 'moderate', targetAreas = [] } = preferences;

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    let response = `Here's a personalized workout suggestion for you:\n\n`;
    
    if (duration <= 20) {
      response += `**Quick ${duration}-Minute HIIT Circuit:**\n`;
      response += `• Jumping jacks - 45s on, 15s rest\n`;
      response += `• Push-ups - 45s on, 15s rest\n`;
      response += `• Mountain climbers - 45s on, 15s rest\n`;
      response += `• Squats - 45s on, 15s rest\n`;
      response += `Repeat 2-3 rounds based on time available.`;
    } else if (duration <= 45) {
      response += `**${duration}-Minute Full Body Workout:**\n`;
      response += `Warm-up: 5 minutes light movement\n\n`;
      response += `**Circuit (3 rounds):**\n`;
      response += `• Push-ups: 3 sets x 10-15 reps\n`;
      response += `• Bodyweight squats: 3 sets x 15-20 reps\n`;
      response += `• Plank hold: 3 sets x 30-60 seconds\n`;
      response += `• Lunges: 3 sets x 10 per leg\n`;
      response += `• Burpees: 3 sets x 5-10 reps\n\n`;
      response += `Cool-down: 5 minutes stretching`;
    } else {
      response += `**${duration}-Minute Comprehensive Workout:**\n`;
      response += `This gives us time for a thorough session!\n\n`;
      response += `**Warm-up:** 10 minutes dynamic movement\n`;
      response += `**Strength Circuit:** 25 minutes\n`;
      response += `**Cardio Finisher:** 10 minutes\n`;
      response += `**Cool-down & Stretch:** 10 minutes\n\n`;
      response += `Would you like me to break down each section in detail?`;
    }

    if (targetAreas.length > 0) {
      response += `\n\n**Focus Areas:** ${targetAreas.join(', ')}\n`;
      response += `I've tailored this workout to emphasize your target areas while maintaining full-body balance.`;
    }

    response += `\n\n💡 **Pro Tip:** Focus on form over speed, and listen to your body throughout the workout!`;

    return {
      id: `workout_suggestion_${Date.now()}`,
      userId,
      message: `Suggest a ${duration}-minute ${intensity} workout`,
      response,
      timestamp: new Date(),
      category: 'workout',
    };
  }

  // Smart response suggestions
  static getQuickResponseSuggestions(category: string): string[] {
    const suggestions = {
      nutrition: [
        "What should I eat for breakfast?",
        "How much protein do I need?",
        "Help me plan meals for the week",
        "What are healthy snack options?",
      ],
      workout: [
        "Create a 30-minute workout",
        "How do I improve my push-ups?",
        "What exercises target my core?",
        "I'm a beginner, where do I start?",
      ],
      general: [
        "How's my progress looking?",
        "Give me some motivation",
        "What should I focus on this week?",
        "Any tips for better results?",
      ],
      motivation: [
        "I'm feeling unmotivated today",
        "Celebrate my recent achievements",
        "Help me stay consistent",
        "I need encouragement",
      ],
    };

    return suggestions[category as keyof typeof suggestions] || suggestions.general;
  }

  // Contextual response analysis
  static analyzeUserSentiment(message: string): 'positive' | 'neutral' | 'negative' {
    const positiveWords = ['great', 'good', 'awesome', 'amazing', 'love', 'excited', 'motivated'];
    const negativeWords = ['tired', 'difficult', 'hard', 'struggle', 'give up', 'unmotivated', 'pain'];

    const lowerMessage = message.toLowerCase();
    const positiveCount = positiveWords.filter(word => lowerMessage.includes(word)).length;
    const negativeCount = negativeWords.filter(word => lowerMessage.includes(word)).length;

    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  }

  // Generate follow-up questions
  static generateFollowUpQuestions(category: string, message: string): string[] {
    const sentiment = this.analyzeUserSentiment(message);
    
    if (sentiment === 'negative') {
      return [
        "What's been the biggest challenge for you?",
        "How can I help make this easier?",
        "Would you like to adjust your current plan?",
      ];
    }

    const followUps = {
      nutrition: [
        "Would you like specific meal suggestions?",
        "Any dietary restrictions I should know about?",
        "How's your energy level throughout the day?",
      ],
      workout: [
        "How did that exercise feel?",
        "Would you like variations of this movement?",
        "Any specific areas you'd like to target next?",
      ],
      general: [
        "What's your main goal right now?",
        "How has your routine been working for you?",
        "Is there anything you'd like to change?",
      ],
    };

    return followUps[category as keyof typeof followUps] || followUps.general;
  }
}