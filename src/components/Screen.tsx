import { Layout, Menu, theme } from "antd";
import type React from "react";
import { useAppStore } from "../stores/appStore";
import { LanguageSelector } from "./Language";

const { Header, Content } = Layout;

export interface IScreenProps {
  children: React.ReactNode;
}

export function Screen({ children }: IScreenProps) {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const setScreen = useAppStore((state) => state.setScreen);

  const screens = new Set();
  screens.add("theory");
  screens.add("traffic");
  screens.add("signs");
  screens.add("exam");

  const items = Array.from(screens).map((value) => ({
    key: value as string,
    label: value as string,
  }));

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ display: "flex", alignItems: "center" }}>
        <div className='demo-logo' />
        <Menu
          theme='dark'
          mode='horizontal'
          defaultSelectedKeys={[items[0].key]}
          items={items}
          style={{ flex: 1, minWidth: 0 }}
          onClick={({ key }) => setScreen(key as any)}
        />
        <LanguageSelector />
      </Header>
      <Content style={{ padding: "48px" }}>
        <div
          style={{
            background: colorBgContainer,
            minHeight: 400,
            padding: 24,
            borderRadius: borderRadiusLG,
          }}
        >
          {children}
        </div>
      </Content>
    </Layout>
  );
}
