import { streamText } from "ai";
import { openrouter } from "../lib/ai";

export default {
  async generaterRecipe(prompt: string) {
    const result = streamText({
      model: openrouter("upstage/solar-pro-3:free"),
      prompt: prompt,
      system:
        "Eres un bartender que tiene 50 años de experiencia y le sirvio una bebida a James Bond",
      temperature: 1,
    });

    return result.textStream;
  },
};
