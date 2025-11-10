// import { ArtTool } from "@/constants/types/tool-type";
// import { StyleSheet, Text, View } from "react-native";
// import ToolItem from "./tool-item";

// type ListToolsProps = {
//   tools: ArtTool[];
//   isFavo?: boolean;
//   onSelectedz: (tool: ArtTool) => void;
// };

// const ListTools = ({ tools, isFavo = false, onSelected }: ListToolsProps) => {
//   if (!tools.length) {
//     return (
//       <View style={{ padding: 20, alignItems: "center" }}>
//         <Text>Danh sách hiện đang trống...</Text>
//       </View>
//     );
//   }

//   return (
//     <>
//       {tools.map((tool) => (
//         <View
//           key={tool.id}
//           style={{
//             width: "47%",
//             margin: 5,
//           }}
//         >
//           <ToolItem tool={tool} isFavo={isFavo} onSelected={onSelected} />
//         </View>
//       ))}
//     </>
//   );
// };

// export default ListTools;
