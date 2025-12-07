import React from "react";
import { Layout } from "antd";
import AppHeader from "./components/AppHeader";
import AppContent from "./components/AppContent";
import AppFooter from "./components/AppFooter";
import { Header, Content, Footer } from "antd/es/layout/layout";

const HtLayout = () => {
  return (
    <Layout style={{ minHeight: "100vh", width: "100vw" }}>
      <Header
        style={{
          padding: "0px",
          backgroundColor: "#441e1e",
          height: "600px",
        }}
      >
        <AppHeader />
      </Header>
      <Content>
        <AppContent />
      </Content>
      <Footer
        style={{ padding: "10px", backgroundColor: "#441e1e", height: "400px" }}
      >
        <AppFooter />
      </Footer>
    </Layout>
  );
};

export default HtLayout;
