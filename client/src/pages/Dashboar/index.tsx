import { Layout, Menu } from "antd";
import { useState } from "react";

const { Header, Sider, Content } = Layout;

export default function ResponsiveLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout>
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        onBreakpoint={(broken) => setCollapsed(broken)}
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div style={{ color: "white", textAlign: "center", padding: 16 }}>
          Logo
        </div>
        <Menu
          theme="dark"
          mode="inline"
          items={[
            { key: "1", label: "Dashboard" },
            { key: "2", label: "Users" },
            { key: "3", label: "Reports" },
          ]}
        />
      </Sider>

      <Layout>
        <Header
          style={{ background: "#1677ff", color: "white", textAlign: "center" }}
        >
          Header
        </Header>
        <Content style={{ padding: "24px" }}>
          <p>Phần nội dung chính</p>
        </Content>
      </Layout>
    </Layout>
  );
}
