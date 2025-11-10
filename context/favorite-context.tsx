import { favoriteService } from "@/api/favorite-services";
import { ArtTool } from "@/constants/types/tool-type";
import { useFocusEffect } from "expo-router";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useState,
} from "react";

type FavoriteContextType = {
  favoriteTools: ArtTool[];
  isEditMode: boolean;
  setIsEditMode: (val: boolean) => void;
  selectedItems: ArtTool[];
  setSelectedItems: React.Dispatch<React.SetStateAction<ArtTool[]>>;
  deleteFavorite: (id: string) => void;
  deleteManyFavorite: (ids: string[]) => void;
  deleteAllFavotite: () => void;
  handleAddFavorite: (tool: ArtTool) => void;
};

const FavoriteContext = createContext<FavoriteContextType | undefined>(
  undefined
);

export const FavoriteToolProvider = ({ children }: { children: ReactNode }) => {
  const [favoriteTools, setFavoriteTools] = useState<ArtTool[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedItems, setSelectedItems] = useState<ArtTool[]>([]);
  useFocusEffect(
    useCallback(() => {
      const fetchFavoriteTools = async () => {
        try {
          const favorite = await favoriteService.getFavoriteTools();
          setFavoriteTools(favorite);
        } catch (error) {
          console.error("Error when fetching data favorite tool", error);
        }
      };
      fetchFavoriteTools();
    }, [favoriteTools.length])
  );

  const handleAddFavorite = async (tool: ArtTool) => {
    try {
      const favoriteList = await favoriteService.getFavoriteTools();
      const exists = favoriteList.some((t) => t.id === tool.id);
      if (!exists) {
        await favoriteService.addFavoriteTool(tool);
        setFavoriteTools((prev) => [...prev, tool]);
      } else {
        await favoriteService.addFavoriteTool(tool);
        setFavoriteTools((prev) => prev.filter((t) => t.id !== tool.id));
      }
    } catch (error) {
      console.error(error);
    }
  };

  // 1
  const deleteFavorite = async (id: string) => {
    try {
      const res = await favoriteService.removeFavoriteTool(id);
      if (res) {
        setFavoriteTools((pre) => pre.filter((t) => t.id !== id));
      }
    } catch (error) {
      console.error("Error deleting favorite:", error);
    }
  };

  const deleteManyFavorite = async (ids: string[]) => {
    try {
      for (const id of ids) {
        await favoriteService.removeFavoriteTool(id);
      }
      setFavoriteTools((prev) => prev.filter((t) => !ids.includes(t.id)));
      setSelectedItems([]);
    } catch (error) {
      console.error("Error deleting many favorites:", error);
    }
  };

  const deleteAllFavotite = async () => {
    try {
      const res = await favoriteService.clearAllFavorites();
      if (res) {
        setFavoriteTools([]);
        setSelectedItems([]);
      }
    } catch (error) {
      console.error("Error clearing all favorites:", error);
    }
  };
  return (
    <FavoriteContext.Provider
      value={{
        favoriteTools,
        isEditMode,
        setIsEditMode,
        selectedItems,
        setSelectedItems,
        deleteManyFavorite,
        deleteFavorite,
        deleteAllFavotite,
        handleAddFavorite,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavoriteTool = () => {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error("useTool must be used within a ToolProvider");
  }
  return context;
};
