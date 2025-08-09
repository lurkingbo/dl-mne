import { ConfigProvider, theme } from "antd";
import { ExamScreen } from "./screens/ExamScreen";
import { TheoryScreen } from "./screens/TheoryScreen";
import { useAppStore } from "./stores/appStore";
import { TrafficScreen } from "./screens/TrafficScreen";
import { SignsScreen } from "./screens/SignsScreen";

export function App() {
  const screen = useAppStore((state) => state.screen);

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
      }}
    >
      {screen === "theory" && <TheoryScreen />}
      {screen === "traffic" && <TrafficScreen />}
      {screen === "signs" && <SignsScreen />}
      {screen === "exam" && <ExamScreen />}
    </ConfigProvider>
  );
}
