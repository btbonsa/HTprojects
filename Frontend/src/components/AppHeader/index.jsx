import React from "react";
import { Space, Typography, Input } from "antd";
import "./header.css";
const { Search } = Input;
import logo from "../../assets/logo.png";

const AppHeader = () => {
  return (
    <div>
      <Space
        direction="horizontal"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Space
          direction="horizontal"
          size={100}
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "flex-start",
          }}
        >
          <img
            src={logo}
            alt="logo"
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              objectPosition: "center",
              borderRadius: "50%",
              background: "#441e1e",
              borderBottom:"10px solidrgb(0, 0, 0)"
            }}
          />
          <Space>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Login</a>{" "}
          </Space>
        </Space>
      </Space>
      <Space
        size={0}
        direction="vertical"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          top: "150px",
        }}
      >
        <Typography.Title
          level={1}
          style={{
            color: "#e88009",
            fontSize: "40px",
            fontWeight: "bold",
            fontFamily: "system-ui",
          }}
        >
          welcome to our HT styles from Turkey{" "}
        </Typography.Title>
        <Typography.Paragraph
          style={{ position: "relative", top: "0px", color: "#fff" }}
        >
          you can find the best styles from turkey here and also get delivery
          <br />
          to your door with search and filter options prouducts
        </Typography.Paragraph>
        <Space size={20}>
          {" "}
          <Search
            placeholder="input search text"
            allowClear
            enterButton
            style={{
              width: "300px",
              position: "relative",
              color: "white",
              borderColor: "white",
              boxShadow: " 0px 0px 10px 0px rgba(0, 0, 0, 0.2)",
            }}
            size="large"
          />
        </Space>
      </Space>
    </div>
  );
};

export default AppHeader;
