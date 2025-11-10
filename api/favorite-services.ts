import { ArtTool } from "./../constants/types/tool-type";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const favoriteService = {
  async getFavoriteTools(): Promise<ArtTool[]> {
    try {
      const resJson = await AsyncStorage.getItem("FAVORITES_TOOLS");
      return resJson != null ? JSON.parse(resJson) : [];
    } catch (error) {
      console.error("Error getting favorites:", error);
      return [];
    }
  },

  async addFavoriteTool(tool: ArtTool): Promise<boolean> {
    try {
      const favorite_list = await this.getFavoriteTools();
      const isExit = favorite_list.find((fav) => fav.id === tool.id);

      if (!isExit) {
        favorite_list.push(tool);
        await AsyncStorage.setItem(
          "FAVORITES_TOOLS",
          JSON.stringify(favorite_list)
        );
        return true;
      } else {
        const updatedList = favorite_list.filter((t) => t.id !== tool.id);
        await AsyncStorage.setItem(
          "FAVORITES_TOOLS",
          JSON.stringify(updatedList)
        );
        return false;
      }
    } catch (error) {
      console.error("Error add favorites:", error);
      return false;
    }
  },

  //xáo 1

  async removeFavoriteTool(toolId: string): Promise<boolean> {
    try {
      const favorite_list = await this.getFavoriteTools();
      const removeItem = favorite_list.filter((t) => t.id !== toolId);
      await AsyncStorage.setItem("FAVORITES_TOOLS", JSON.stringify(removeItem));
      return true;
    } catch (error) {
      console.error("Error removing favorite:", error);
      return false;
    }
  },

  async clearAllFavorites(): Promise<boolean> {
    try {
      await AsyncStorage.removeItem("FAVORITES_TOOLS");
      return true;
    } catch (error) {
      console.error("Error clearing favorites:", error);
      return false;
    }
  },
};
