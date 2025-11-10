import { toolService } from "@/api/tool-services";
import { ArtTool } from "@/constants/types/tool-type";
import {
  createContext,
  useEffect,
  useState,
  ReactNode,
  useContext,
} from "react";

type ToolContextType = {
  tools: ArtTool[];
  brands: string[];
  loading: boolean;
  getToolById: (id: string) => ArtTool | undefined;
  refreshTools: () => Promise<void>;
};

const ToolContext = createContext<ToolContextType | undefined>(undefined);

export const ToolProvider = ({ children }: { children: ReactNode }) => {
  const [tools, setTools] = useState<ArtTool[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTools = async () => {
    setLoading(true);
    try {
      const data = await toolService.getAllTools();
      setTools(data);

      const brandList = Array.from(new Set(data.map((tool) => tool.brand)));
      setBrands(brandList);
    } catch (error) {
      console.error("Error fetching tools:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTools();
  }, []);

  const getToolById = (id: string) => tools.find((tool) => tool.id === id);

  const refreshTools = async () => {
    await fetchTools();
  };

  return (
    <ToolContext.Provider
      value={{ tools, brands, loading, getToolById, refreshTools }}
    >
      {children}
    </ToolContext.Provider>
  );
};

export const useTool = () => {
  const context = useContext(ToolContext);
  if (!context) {
    throw new Error("useTool must be used within a ToolProvider");
  }
  return context;
};
