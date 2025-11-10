import { ArtTool } from "@/constants/types/tool-type";
import axiosClient from "./axiosPublic";

export const toolService = {
  getAllTools: async (): Promise<ArtTool[]> => {
    try {
      const res = await axiosClient.get<ArtTool[]>("/");

      return res.data;
    } catch (error) {
      console.error("Error when fetching all tools", error);
      throw error;
    }
  },

  getBrands: async (): Promise<string[]> => {
    try {
      const res = await axiosClient.get<ArtTool[]>("/");

      const brands = Array.from(new Set(res.data.map((tool) => tool.brand)));
      return brands;
    } catch (error) {
      console.error("Error when fetching brands", error);
      throw error;
    }
  },
};
